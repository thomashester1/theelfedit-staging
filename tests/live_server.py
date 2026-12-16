#!/usr/bin/env python3
"""Emulates the live IONOS rules in live-htaccess/.htaccess."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse, parse_qs

ROOT = Path('/workspace')
PORT = 8767
PAGES = {
    'shop', 'treats', 'play', 'music', 'elfora', 'our-story', 'questions',
    'delivery', 'safety', 'privacy', 'basket', 'checkout',
}
PRODUCTS = {
    'candy-cane-can', 'mini-pigs-and-blankets', 'candy-cane-bites', 'peppermint-bar',
    'santa-sleigh-handheld', 'christmas-trumpet', 'festive-guitar', 'snowman-tablet',
    'candy-stripe-lolly', 'christmas-piano',
}
HTML_MAP = {
    'index.html': '/',
    'shop.html': '/shop',
    'story.html': '/our-story',
    'faq.html': '/questions',
    'delivery.html': '/delivery',
    'safety.html': '/safety',
    'privacy.html': '/privacy',
    'basket.html': '/basket',
    'checkout.html': '/checkout',
    'health-edit.html': '/elfora',
    'elfora.html': '/elfora',
}
for slug in PRODUCTS:
    HTML_MAP[slug + '.html'] = '/product/' + slug


class Handler(BaseHTTPRequestHandler):
    def do_HEAD(self):
        self._route(send_body=False)

    def do_GET(self):
        self._route(send_body=True)

    def _route(self, send_body):
        parsed = urlparse(self.path)
        path = unquote(parsed.path)
        query = parse_qs(parsed.query)
        name = path.rsplit('/', 1)[-1]
        if name == 'shop.html':
            cat = (query.get('category') or [''])[0]
            dest = {'Treats': '/treats', 'Play': '/play', 'Music': '/music'}.get(cat, '/shop')
            return self.redirect(dest, send_body)
        if name == 'product.html':
            ident = (query.get('id') or [''])[0]
            dest = '/product/' + ident if ident else '/shop'
            return self.redirect(dest, send_body)
        if name in HTML_MAP:
            return self.redirect(HTML_MAP[name], send_body)
        if name == 'health-edit':
            return self.redirect('/elfora', send_body)
        if path != '/' and path.endswith('/'):
            trimmed = '/' + path.strip('/')
            leaf = trimmed.strip('/').split('/')
            if leaf and (leaf[-1] in PAGES or (len(leaf) == 2 and leaf[0] == 'product')):
                return self.redirect(trimmed, send_body)
        clean = path.rstrip('/') or '/'
        leaf = [p for p in clean.split('/') if p]
        known = False
        if len(leaf) == 1 and leaf[0] in PAGES:
            known = True
        if len(leaf) == 2 and leaf[0] == 'product' and leaf[1].replace('-', '').isalnum():
            known = True
        if known:
            return self.file(ROOT / 'index.html', 200, send_body)
        rel = path.lstrip('/')
        fs = ROOT / rel if rel else ROOT / 'index.html'
        if path == '/':
            return self.file(ROOT / 'index.html', 200, send_body)
        if fs.is_file():
            return self.file(fs, 200, send_body)
        return self.file(ROOT / '404.html', 404, send_body)

    def redirect(self, dest, send_body):
        self.send_response(301)
        self.send_header('Location', dest)
        self.send_header('Content-Length', '0')
        self.end_headers()

    def file(self, fs, status, send_body):
        data = fs.read_bytes()
        ctype = 'text/html; charset=utf-8'
        if fs.suffix == '.txt':
            ctype = 'text/plain; charset=utf-8'
        elif fs.suffix == '.webp':
            ctype = 'image/webp'
        elif fs.suffix == '.png':
            ctype = 'image/png'
        self.send_response(status)
        self.send_header('Content-Type', ctype)
        if fs.suffix in {'.html', '.htm'} or status == 404:
            self.send_header('Cache-Control', 'no-cache, must-revalidate')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        if send_body:
            self.wfile.write(data)

    def log_message(self, fmt, *args):
        return


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
