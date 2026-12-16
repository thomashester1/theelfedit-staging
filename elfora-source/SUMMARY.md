# Elfora source summary (theelfedit.com)

Prepared 16 Dec 2026 by Naomi. Everything below is quoted from the OneDrive material. Nothing has been invented. Where the material is silent, this file says so.

## Where it came from (OneDrive)
There is no folder or file named "Elfora". Searching for "Elfora" / "elfora" found only the text of `The_Elf_Edit_Current_Handover.md`. The material is in a new OneDrive folder at the root:

**OneDrive: /The Elf Edit** (created 16 Dec 2026 12:36 UK)

| File | Size (bytes) | Modified (UK) |
| --- | --- | --- |
| The_Elf_Edit_Current_Handover.md | 2,376 | 16 Dec 2026 12:37 |
| The_Elf_Edit_Updated_Website.zip | 22,090,583 | 16 Dec 2026 12:37 |
| The_Elf_Edit_Claude_Complete_Handover.zip | 81,758,595 | 16 Dec 2026 12:40 |

An older folder, **OneDrive: /Websites/The Elf Edit** (15 Dec 2026 17:45), holds README.md, The_Elf_Edit_Print_Files_3MF_only.zip and The_Elf_Edit_Shop_Prototype.zip. Its README has no mention of Elfora. It was not downloaded.

Local copies are in /workspace/theelfedit-staging/elfora-source/. The zips are unpacked into `updated-website/` and `claude-complete-handover/`.

### OneDrive folder tree with item ids
~~~
/The Elf Edit/                                   folder  91A4746CB5B1AFB6!s9266b4a6f4784bb7a69f3f2f057a9d7a  (created 16 Dec 2026 12:36 UK)
├── The_Elf_Edit_Current_Handover.md             2,376 B       91A4746CB5B1AFB6!s5d2bf10533e34ec9b36bd1abbac54cee  modified 16 Dec 12:37 UK
├── The_Elf_Edit_Updated_Website.zip             22,090,583 B  91A4746CB5B1AFB6!s253dd2a229c94842bf9b6f0a5a52da39  modified 16 Dec 12:37 UK
└── The_Elf_Edit_Claude_Complete_Handover.zip    81,758,595 B  91A4746CB5B1AFB6!s2771bc16e4fc45f69f16fa3372ad957a  modified 16 Dec 12:40 UK
~~~
The OneDrive folder has no subfolders. The folders named in the handover (website/, artwork/, previous-project/, manufacturing-reference/) are not in OneDrive as folders. website/ matches the contents of The_Elf_Edit_Updated_Website.zip, and previous-project/ matches The_Elf_Edit_Claude_Complete_Handover.zip.

Older folder, for reference: /Websites/The Elf Edit (folder 91A4746CB5B1AFB6!seb36a45fb7924d21b34d9c8bc99a1004, 15 Dec 2026) holds README.md (91A4746CB5B1AFB6!s5d882a99549c4464accbb83e194ec13d), The_Elf_Edit_Print_Files_3MF_only.zip (91A4746CB5B1AFB6!s2ed1c88b731344ccb0ad5170f97cb12c) and The_Elf_Edit_Shop_Prototype.zip (91A4746CB5B1AFB6!s1ccb4636502f4821b7099e8c4ae58281). It predates Elfora.

## The_Elf_Edit_Current_Handover.md: key points (read in full)
- Latest website entry point: website/site/index.html (in the zip this is site/index.html).
- New separate **"The Health Edit"** concept page, linked from the main navigation, the shop and the homepage.
- Working collection name **ELFORA**, as shown in the latest artwork. "Health Edit" is a **provisional section title**. The earlier **ALPHORA** artwork is kept for reference only. Keep the brand distinct from Sephora.
- All beauty items are **miniature non-functional props**, not actual cosmetics or health products. **Beauty range: images only; no print-ready 3MFs.**
- Rename the 50 mm Candy Cane Coke model to **Candy Cane Cola**, keeping the shape, stripes and red lid / black lettering. The latest candy artwork is a concept, not revised CAD. The existing 3MF still says Coke.
- Food range: review both sweet bags, the peppermint bar and the lolly. Prefer single-piece construction with smooth label surfaces and bold lettering. If splitting is needed, use concealed snap/press-fit joints, assembled by the family, no glue.
- The Peppermint V3 physical print failed at the text and brand area. Do not print it again unchanged.
- No third-party names or branding on products for sale without clearance. The updated food concept contains brand references.
- The site "remains a local staging prototype, no payments or public hosting".
- Oliver was sent the five concept pictures on 16 December. No revised print files were sent. Independent QA and physical validation are outstanding.

Site rules from the zip's HANDOVER_FOR_CLAUDE_OR_GROK.md and site/START_HERE.md:
- Keep the approved Christmas elf hero, the red-and-gold framed cards and the forest-green background. Keep images in proportion and never cut products off.
- Keep the snow, garlands, glow, motion toggle and reduced-motion handling. Keep search, sorting, filters, the basket and separate product pages.
- No live payments or orders. Keep noindex,nofollow and robots.txt.
- First name only for the child. A parent manages the business. No fake availability or reviews. Concept images are illustrative.
- Note: these source files still use "Licci" and status words such as "Proposed price · Studio concept". The live site rules (spell it "Lici", no temporary/status/demo/concept/illustrative wording visible) take precedence.

## What Elfora is
From The_Elf_Edit_Current_Handover.md (also copied inside the Updated Website zip as CURRENT_UPDATE.md):
> "The existing Christmas storefront now includes a separate **The Health Edit** concept page and links in the main navigation, shop and homepage. Working collection name: **ELFORA**, as shown in the latest artwork; Health Edit is a provisional section title. Earlier ALPHORA artwork is retained for reference only. Keep the brand distinct from Sephora. All beauty items are miniature non-functional props, not actual cosmetics or health products."
> "Beauty range: images only at present; no print-ready 3MFs."

The Updated Website zip adds **one new page, `site/health-edit.html`**, plus an Elfora promo block on the home page and the shop page. It also adds a "The Health Edit" link in the main navigation and footer of every page.

## Pages and sections, as written

### health-edit.html
- Title: "The Health Edit | ELFORA miniature beauty collection"
- Meta description: "Explore ELFORA, a festive miniature beauty and wellbeing-inspired accessory concept by The Elf Edit. Non-functional props in development." robots: noindex,nofollow. og:image assets/elfora-holiday.webp
- Hero (`.beauty-hero`):
  - eyebrow "A new collection by The Elf Edit"
  - wordmark "ELFORA"
  - h1 "The Health Edit"
  - "A little festive pampering for your Christmas elves. Discover our miniature beauty-inspired accessories, imagined by Licci."
  - status pill "Collection concept · In development"
  - image elfora-holiday.webp, alt "ELFORA festive miniature beauty collection concept, with candy cane hand cream, blush, lip colour and Christmas accessories"; caption "Illustrative design concept, not a photograph of manufactured products."
- Details (`.beauty-details`):
  - eyebrow "Little luxuries"; h2 "A miniature beauty counter"; "Festive accessories for elf scenes, not real cosmetics or health products."
  - image elfora-detail.webp, alt "Closer concept view of ELFORA miniature beauty accessories"; caption "Concept artwork; final shapes, colours and dimensions subject to print tests."
  - h3 "In development"
  - "Candy cane hand cream tube, peppermint blush compact, festive lip colour, miniature bottle, striped vanity bag, gift bag, skate and Santa hat accessory."
  - "All are intended as non-functional miniature props. No real cosmetics, liquids or edible contents. Not currently available to order."
  - link "Explore the original Christmas collection →" (shop.html)
- There are no individual product pages, prices, sizes or add-to-basket buttons for Elfora.

### Promo block on index.html and shop.html (`.beauty-promo`)
- image elfora-holiday.webp, alt "ELFORA miniature beauty range concept"
- eyebrow "Discover a new collection"; h2 "The Health Edit"
- "ELFORA: a little festive pampering for your elves. Explore the beauty-inspired miniature concepts."
- link "Discover ELFORA →" (health-edit.html)
- small print "Illustrative concepts · Coming soon"

### Navigation
- Main nav on every page: Shop all · Treats · Play · Music · **The Health Edit** (health-edit.html) · Our story, plus Basket.
- Footer "The collection" column: All miniatures · **The Health Edit** · Our story · Questions & answers.

### Styling
The CSS block is `/* ELFORA collection extension */` at line 21 of site/style.css. The classes are .beauty-hero, .beauty-promo, .beauty-copy, .beauty-wordmark, .beauty-status, .beauty-details, .beauty-detail-grid and .beauty-list. Colours: cream background #f7eee4, text #262524, status pill #78303e, gold border #c4a96b. Below 800 px the layout becomes one column. The Elfora styling in this source is a cream beauty-counter look, not the dark forest-green V3 storefront. **The live site has its own V3 style, which Tom wants kept.**

## Elfora products
There are **no Elfora prices, sizes or product descriptions anywhere** in the material: none in the text, the page or catalogue.json. catalogue.json still lists only the 10 original products. The only product information is the list on health-edit.html and the labels printed on the artwork:

| Item as listed on health-edit.html | Label on the artwork | Price |
| --- | --- | --- |
| Candy cane hand cream tube | "ELFORA – by The Elf Edit – Candy Cane Hand Cream" (light blue tube) | none given |
| peppermint blush compact | "ELFORA – by The Elf Edit – Blush" (cream compact, pink blush) | none given |
| festive lip colour | "ELFORA – by The Elf Edit – Red Tint" (red lipstick) | none given |
| miniature bottle | "ELFORA – by The Elf Edit – Christmas Pudding Fizz" (green bottle, gold top) | none given |
| striped vanity bag | red/cream striped small bag with candy-cane handles, "ELFORA – by The Elf Edit" | none given |
| gift bag | unclear which item this is (see below) | none given |
| skate | red ice skate with white laces and snowflake, "ELFORA – by The Elf Edit" | none given |
| Santa hat accessory | red Santa hat with white trim, with a round mirror inside, "ELFORA – by The Elf Edit" | none given |

Artwork sign: "ELFORA / HOLIDAY MINI COLLECTION".

Existing 10 products (catalogue.json, unchanged, prices in pence): Candy Cane Can 499, Mini Pigs & Blankets 549, Candy Cane Bites 549, Peppermint Bar 399, Santa Sleigh Handheld 699, Christmas Trumpet 599, Festive Guitar 699, Snowman Tablet 599, Candy Stripe Lolly 349, Christmas Piano 899.

## Images
| File | Size | Pixels | What it shows |
| --- | --- | --- | --- |
| updated-website/site/assets/elfora-holiday.webp | 315,982 | 1600×900 | Hero: snowy marble tiered stand. Top: ELFORA hand cream tube, blush compact, Red Tint lipstick, Christmas Pudding Fizz bottle, under an "ELFORA HOLIDAY MINI COLLECTION" sign with a red bow. Bottom: striped bag, skate, striped tote bag, Santa hat with mirror. Christmas tree, lantern, gifts. |
| updated-website/site/assets/elfora-detail.webp | 315,938 | 1536×1024 | Closer view of the same 8 items in snow, with the labels readable. |
| updated-website/site/assets/candy-collection-concept.webp | 408,340 | 1536×1024 | Updated food collection concept: Candy Cane Cola can, **"Cadbury Buttons"** purple bag, **"M&S Jelly Sweets"** red bag, The Elf Edit Christmas Pudding Fizz bottle, Peppermint Bar, swirl lolly. Not Elfora. Not referenced by any HTML page. It contains third-party brand names. |
| Other files in updated-website/site/assets, previews/, design-references/ | – | – | Existing Christmas site assets and older previews (previews are from before the Health Edit page). |
| claude-complete-handover/visuals/* | – | – | Earlier 15 Dec handover visuals and print files. No Elfora. |

## 3D printing files (listed only; none contain Elfora copy)
I searched every file inside The_Elf_Edit_Claude_Complete_Handover.zip, including nested zips and 3MFs, for "elfora", "alphora" and "health edit": 0 hits. The handover says: "Beauty range: images only at present; no print-ready 3MFs."
- claude-complete-handover/current_print_files/: Candy_Cane_Coke_50mm_AMS_Colour_Fix.3mf (404,860 B); Candy_Cane_Coke_50mm_STLs.zip (615,824 B: 01_Red, 02_White, 03_Black_Lettering, 04_Black_Lid .stl + PRINT_INSTRUCTIONS.txt); The_Elf_Edit_V3_Print_Pack.zip (68,873,001 B: 3MF/STL for Mini Pigs and Blankets, Candy Cane Bites, Peppermint Bar + READ_ME_FIRST.txt).
- claude-complete-handover/historical_superseded/: Candy_Cane_Coke_AMS.3mf, Candy_Cane_Coke_50mm_AMS.3mf, Candy_Cane_Coke_Colour_STLs.zip, Candy_Cane_Coke_Editable.step, The_Elf_Edit_Collection.zip (V1 3MFs for 9 products), The_Elf_Edit_V2_Wrappers.zip.
- claude-complete-handover/The_Elf_Edit_Claude_Handover.md/.pdf and START_HERE.txt (15 Dec): earlier handover, no Elfora.

## Unclear points and conflicts
1. **Missing artwork.** The handover lists `artwork/` ("five new original-resolution concept images, including ELFORA, ALPHORA variant, and updated food collection") and `manufacturing-reference/` (failed peppermint photo, engineering board). **Neither folder is in OneDrive /The Elf Edit or inside either zip.** The handover also refers to `website/site/index.html`, but the zip has `site/` at its root and no `website/` folder. Only the web-sized Elfora images (elfora-holiday.webp, elfora-detail.webp) are available. The ALPHORA variant is not present at all.
2. **Name.** The text calls Elfora "imagined by Licci". The live site rule spells the child's name **"Lici"**. Tom's dictated message also used "Lissy". The build should use "Lici".
3. **Section title.** The menu and page heading say "The Health Edit", which the handover calls a "provisional section title". The collection name is ELFORA. Tom called the section "Elfora". Which label goes in the menu is not settled.
4. **"Health" wording.** The page says "not real cosmetics or health products" and "wellbeing-inspired". The title "The Health Edit" may read as health products. This is flagged, not resolved.
5. **Product names differ** between the text and the artwork: "festive lip colour" vs "Red Tint"; "miniature bottle" vs "Christmas Pudding Fizz"; "peppermint blush compact" vs "Blush". "gift bag" and "striped vanity bag": the artwork shows a small striped bag with candy-cane handles and a striped tote with a white handle. It is unclear which is which.
6. **No prices, sizes or descriptions** for any Elfora item. Do not invent them. Show them as not available / coming soon, in the live site's wording.
7. **Style.** The source Elfora page uses a cream beauty layout and the source site still carries wording that Tom had removed from live: "Collection preview" in the strip, "Proposed price · Studio concept", "Storefront demonstration", "demo terms", "Illustrative", "Licci". **Do not replace the live site with this zip.** Take only the Elfora content and adapt it to the live V3 style and wording.
8. **Third-party brands.** The handover says: "Do not use third-party names or branding on products intended for sale without clearance. Updated food concept contains brand references that require replacement or clearance." The food concept image shows Cadbury and M&S. The handover also says to rename Candy Cane Coke to "Candy Cane Cola".
9. **Earlier notes conflict with later decisions.** HANDOVER_FOR_CLAUDE_OR_GROK.md says "Licci is the correct spelling" and mentions theelfedit.co.uk as unverified. Later live-site rules override both.

## What was pushed
Repo thomashester1/theelfedit-staging, branch main, folder elfora-source/: 92 files added in commit 515fb4ae1b815700c348940c30b759057b3ed443.
- SUMMARY.md, The_Elf_Edit_Current_Handover.md, The_Elf_Edit_Updated_Website.zip
- updated-website/: everything unpacked from The_Elf_Edit_Updated_Website.zip (68 files)
- claude-complete-handover/: START_HERE.txt, The_Elf_Edit_Claude_Handover.md, The_Elf_Edit_Claude_Handover.pdf and visuals/ (18 images)
- Not pushed (3D print/CAD files, no Elfora copy; kept on the box): The_Elf_Edit_Claude_Complete_Handover.zip (81.8 MB) and the contents of claude-complete-handover/current_print_files/ and historical_superseded/.
- No image was over 5 MB, so no compressed copies were needed.
