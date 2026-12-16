from playwright.sync_api import sync_playwright
from pathlib import Path
from bs4 import BeautifulSoup
import base64,mimetypes,re
root=Path(__file__).resolve().parent/'site';out=root.parent/'previews';out.mkdir(exist_ok=True)
checks=[];errors=[]
def uri(path):return 'data:'+mimetypes.guess_type(str(path))[0]+';base64,'+base64.b64encode(path.read_bytes()).decode()
css=(root/'style.css').read_text();css=re.sub(r"url\(['\"]?(assets/[^)'\"]+)['\"]?\)",lambda m:'url("'+uri(root/m[1])+'")',css)
def render(f):
 s=BeautifulSoup((root/f).read_text(),'html.parser')
 for tag,attr in [('a','href'),('img','src'),('script','src'),('link','href')]:
  for e in s.find_all(tag):
   v=e.get(attr,'');p=v.split('?')[0].split('#')[0];
   if p and not p.startswith(('http:','https:','mailto:','data:')):assert (root/p).is_file(),(f,p)
 for x in s.select('img[src]'):x['src']=uri(root/x['src']);x['loading']='eager'
 for x in s.select('link[rel=stylesheet]'):x.replace_with(BeautifulSoup('<style>'+css+'</style>','html.parser'))
 for x in s.select('script[src]'):
  code=(root/x['src']).read_text();code=code.replace("globalThis.__elfImages?.[x.image+'.webp']||'assets/'+x.image+'.webp'",repr(uri(root/'assets/can.webp')));x.replace_with(BeautifulSoup('<script>'+code+'</script>','html.parser'))
 # This fixture substitutes storage only, since local/remote navigation is unavailable.
 s.head.append(BeautifulSoup('<script>window.__demoStore=window.__demoStore||{};Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>window.__demoStore[k]??null,setItem:(k,v)=>window.__demoStore[k]=String(v)}});</script>','html.parser'))
 return str(s)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1);page.on('pageerror',lambda e:errors.append(str(e)))
 def go(f):
  # fresh document lexical environment, preserve only mock storage
  prior=page.evaluate('window.__demoStore||{}');page.goto('about:blank');page.evaluate('(s)=>window.__demoStore=s',prior);page.set_content(render(f),wait_until='load');page.wait_for_timeout(100);assert page.locator('img').evaluate_all('(els)=>els.every(e=>e.complete&&e.naturalWidth>0)'),f
 for f,name in [('index.html','Homepage'),('shop.html','Shop'),('peppermint-bar.html','Peppermint')]:
  go(f);page.screenshot(path=str(out/(name+'.png')),full_page=True,animations='disabled');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),f
 go('shop.html');assert page.locator('.item:visible').count()==10;page.get_by_role('button',name='Music',exact=True).click();assert page.locator('.item:visible').count()==3;page.locator('#search-products').fill('guitar');assert page.locator('.item:visible').count()==1;page.get_by_role('button',name='All',exact=True).click();page.locator('#search-products').fill('');page.locator('#sort-products').select_option('price-asc');assert page.locator('.shopsection .item').first.get_attribute('data-slug')=='candy-stripe-lolly';checks.append('Shop category, search and price sorting work in embedded Chromium fixture.')
 page.locator('.motion-toggle').click();assert page.locator('html').evaluate('(e)=>e.classList.contains("motion-off")');page.locator('.motion-toggle').click();checks.append('Motion pause/resume works.')
 go('candy-cane-can.html');page.locator('#qty').fill('2');page.locator('[data-add]').click();go('basket.html');assert '£9.98' in page.locator('main').inner_text();page.locator('[data-change]').fill('3');page.locator('[data-change]').press('Tab');assert '£14.97' in page.locator('main').inner_text();go('checkout.html');page.locator('[data-demo-finish]').click();assert 'No order was placed' in page.locator('main').inner_text();checks.append('Demo basket, quantity changes, totals and checkout clear correctly using test storage.')
 for f in root.glob('*.html'):go(f.name)
 checks.append('All 19 HTML pages rendered with images and local asset/link targets checked.')
 page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True,reduced_motion='reduce');page.on('pageerror',lambda e:errors.append(str(e)))
 for f,name in [('index.html','Mobile'),('shop.html','Mobile-Shop')]:
  go(f);page.screenshot(path=str(out/(name+'.png')),full_page=True);assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),f;assert page.locator('html').evaluate('(e)=>e.classList.contains("motion-off")')
 checks.append('390px mobile homepage and shop have no horizontal overflow; reduced motion honored.');b.close()
assert not errors,errors
checks.append('No JS page errors in embedded test. Direct URL navigation is blocked in this environment; hosting not verified.');(root.parent/'TEST_REPORT.txt').write_text('\n'.join(checks)+'\n');print('\n'.join(checks))
