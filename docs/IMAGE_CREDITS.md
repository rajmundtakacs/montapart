# Image credits

## Podgorica and Sveti Nikola — 2026-11-30

- Podgorica: [Daytime view of the Millennium Bridge from Podgorički park](https://unsplash.com/photos/a-large-white-bridge-over-a-river-next-to-a-tall-building-2LYV9OBX9W0) by Denis Ismailaj, available under the [Unsplash License](https://unsplash.com/license). Local file: `public/images/attractions/varosok/podgorica-millennium.jpg`.
- Sveti Nikola (Hawaii): [01 Sveti Nikola island](https://commons.wikimedia.org/wiki/File:01_Sveti_Nikola_island.jpg) by BuhaM, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The photograph shows the beach and chapel on Sveti Nikola Island near Budva. Local file: `public/images/attractions/strandok/sveti-nikola-hawaii.jpg`.
- Both local images and their WebP variants are resized. List cards and the Podgorica detail photo use a 4:3 crop in CSS. On each detail page, the information icon beneath the photo opens the author/source and license links and the modification note.

## Client follow-up — 2026-11-20, Netlify preview

- The local homepage hero trial uses `main_vágva_3.HEIC` from the client's `cover ötletek` folder. The actual source is a 4000 × 2250 JPEG; responsive WebP files are `index/hero-client-coast.webp` and `index/hero-client-coast-mobile.webp`. The mobile version is cropped separately. The existing tint/softening remains CSS. No generative edits or enlargement; the original stays in Drive and the private local source cache. The previous hero remains available.
- Villa Vita's cover uses the requested garden photograph `VV_kert_12.HEIC` through its existing web copy `apartmanok/villa-vita/kert-02.jpg`. The card uses a 4:3 crop positioned to show the roof and the upper part of the yard. PetroVibes uses the client-approved candidate `PetroVibes_1.jpg`, cropped to 4:3 as `apartmanok/petrovibes/petrovibes-cover.jpg`.
- The five Blue Apartment 2 images numbered 13–17 now belong to Apartment 3; Rustic Apartment 2 images 2–5 belong to Apartment 1. Existing web files are reused without deletion; the common Drive originals were moved to the correct unit folders, with distinct descriptive filenames to avoid collisions. IDs, source and destination folders, and verification are recorded privately in `docs/montapart-followup-20261120.local`.
- The five Virágos galleries use 30 selected client photos under `apartmanok/viragos/ap1–ap5/friss/`. Apartment 2 also retains images 2, 3, 4 and 9. Apartment 3 also retains images 3, 4, 6 and 7. Apartment 4 replaces the two bathroom photos. Selected originals were copied to the five matching shared Drive folders and verified. The private source map is `docs/montapart-viragos-20261120.local`. Budva and Fehér Hotel await client photos.
- This follow-up is visible on the Netlify review preview, deploy `6b007c93c019c90b439f3675`.

## Client material update — 2026-11-19, local preview

- The client-selected `public/images/index/montenegro-client.jpg` replaces the provisional Sveti Stefan image on the Montenegro page and its home card. The former photograph remains available elsewhere.
- Client-provided beach photos now illustrate ten of the eleven new beach entries (`*-client.jpg` under `attractions/strandok/`). No photo has been assigned to Sveti Nikola/Hawaii without an identified source; its description remains available. The earlier beach stock files are retained but are no longer the active beach cards.
- Client photos illustrate the new Ostrog and Ulcinj entries and the Beška/Skadar boat tour. The existing Lovćen exterior photo and its CC BY-SA credit remain in use alongside the new client description.
- The Canj and Sutomore hotel covers, and the home Hotelek card, now use the corresponding client-supplied hotel photographs. Their cards also open galleries of 13 and 10 selected client photographs under `public/images/hotelek/canj/` and `public/images/hotelek/sutomore/`, including the existing covers; originals were copied into the matching shared project folders. The other hotel cards still retain their previous provisional photographs.
- Selected client apartment photos are used for Villa Vita, PetroVibes, Zöld, Panoráma, Adria, the private-beach studios and the pool/private-beach house. The pool house has separate galleries for four accommodation types and shared garden/coast images. Adria currently uses shared exterior photographs; the studios represent an accommodation category rather than a confirmed inventory count. The Aranypart galleries now use the client-supplied lower/upper floor photographs, matched to the two units.
- External source originals are preserved; selected originals have been copied into the corresponding shared project folders. JPEG and HEIC conversion/resizing is technical image processing, with no image generation or upscaling. The site serves responsive WebP derivatives through the existing pipeline. The Perazića Do card aligns the panorama to the left as requested in the source filename.
- Private source IDs, selected image order, shared-copy IDs and web paths are recorded in the ignored `docs/montapart-*-20261119.local` manifests. These are client-supplied assets for this project, not newly acquired stock licenses.
- This section describes local work; no Netlify publication took place in this update.

## Home hero: open sea near Budva

- Local assets: `public/images/index/hero-budva-open.webp` and `public/images/index/hero-budva-open-mobile.webp`.
- Photographer: Ekin Deniz Çoban (@ekindenizc).
- Photo: [A large body of water sitting next to a lush green hillside](https://unsplash.com/photos/a-large-body-of-water-sitting-next-to-a-lush-green-hillside-QCoBEFPBGsI).
- Location stated by the photo page: Budva, Montenegro, a destination in the site’s transfer list.
- License: [Unsplash License](https://unsplash.com/license), verified on the individual free photo page on 2026-10-20. Commercial use is allowed without mandatory attribution.
- Downloaded source: `https://images.unsplash.com/photo-1688918466975-718e5d9b0623?fm=jpg&q=90&w=2800&fit=max` (2800 × 1521).
- Desktop derivative: full composition resized to 2400 px wide, WebP quality 80.
- Mobile derivative: portrait crop at source coordinates left 380, top 320, width 800, height 1201; WebP quality 82. Less sky, with the coast retained alongside the sea; CSS uses a 20% horizontal focal position for different phone proportions.
- A masked 1 px CSS backdrop blur fades away from the copy (centered on desktop, left aligned on mobile); the source photo remains unmodified.
- No generative changes or upscaling. Responsive image selection keeps phones from downloading the desktop file.
- Status: used on the Netlify review preview; this is not the final production website.

The previous `main3.png` asset is retained. Its beach could not be independently identified. This entry covers only the replacement hero, not the licensing of other existing site images.

## Client-supplied town and landmark photographs

- Local originals: 19 JPEG files under `public/images/attractions/varosok/` and `public/images/attractions/nevezetessegek/`, received on 2026-11-09.
- The client’s content contributor supplied these for the Montapart website and identified them as her own photographs in the accompanying email. They are client-supplied material, not stock or Creative Commons assets.
- Original image bytes are preserved. The existing image pipeline creates responsive WebP copies with camera orientation applied; no generated imagery or upscaling is used.
- Sveti Stefan currently illustrates the new page and its home card provisionally; the client’s final card-image choice is pending.
- Private Drive file IDs and original filename mappings are recorded in `docs/montapart-photos-20261109.local` and are not published.

### Client photo correction — 2026-11-10

- The client replaced the incorrectly labelled Kotor photo with a new Kotor photograph. `public/images/attractions/varosok/kotor.jpg` now uses that corrected source for both the town card and detail page.
- The previous photograph actually shows Budva. It is preserved as `public/images/attractions/varosok/budva-3.jpg`, matching the client’s renamed Drive source, but is not displayed. Budva’s detail page uses only the original ballerina photograph, consistent with the other town pages.
- Original JPEGs are preserved; the existing pipeline produces the responsive WebP variants.

## Provisional beach stock photographs

Downloaded on 2026-11-09. These three photographs replace the unrelated beach stock imagery in the Látnivalók beach cards. The cards are provisional; detailed client-supplied beach copy is still pending.

| Local asset under `public/images/attractions/strandok/` | Photographer and photo page | Location stated by the photographer |
| --- | --- | --- |
| `sutomore.jpg` | Oleksandr (@pan_snig), [A couple of rocks sitting on top of a sandy beach](https://unsplash.com/photos/a-couple-of-rocks-sitting-on-top-of-a-sandy-beach-yHYF1jdZBdc) | Sutomore, Montenegro; the specific beach is not named, so the card uses only the town name. |
| `sveti-stefan.jpg` | Lieana Slapinsh (@smitik), [An aerial view of a small village on an island](https://unsplash.com/photos/an-aerial-view-of-a-small-village-on-an-island-5zYrv9cHDqE) | Sveti Stefan, Montenegro. CSS aligns the portrait image to the bottom to retain the beach in the card crop. |
| `drobni-pijesak.jpg` | Stefan Kostić (@thestefankostic), [A large rock in the middle of a body of water](https://unsplash.com/id/foto/batu-besar-di-tengah-badan-air-JGcRuNmZonQ) | Drobni Pijesak beach, Drobnići, Montenegro. |

- Each photo page identifies the photograph as free under the [Unsplash License](https://unsplash.com/license), which permits free commercial use. Verified 2026-11-09.
- Download sources, respectively: `https://images.unsplash.com/photo-1681563016952-29bb01ac0ea6`, `https://images.unsplash.com/photo-1727551237079-9911cf8e3200`, `https://images.unsplash.com/photo-1635255227873-b81dccdce3e7`.
- Download parameters: `fm=jpg&q=85&w=1600&fit=max`. The existing pipeline produces responsive WebP variants. No generated imagery or upscaling is used.

## Home category thumbnails — 2026-11-09

- The Látnivalók home card now uses the client-supplied Kotor / San Giovanni photograph, `public/images/attractions/nevezetessegek/san-giovanni-erod.jpg`, covered by the client-supplied photographs section above. It replaces the unrelated monument stock photograph.
- The Hotelek home card now uses `public/images/index/hotelek-budva.jpg`: Lieana Slapinsh (@smitik), [An aerial view of a hotel and beach](https://unsplash.com/photos/an-aerial-view-of-a-hotel-and-beach-JxkIW9gjR2Y). The photographer identifies the location as Budva, Montenegro. Free commercial use under the [Unsplash License](https://unsplash.com/license), verified on the individual photo page on 2026-11-09.
- Hotel photo download: `https://images.unsplash.com/photo-1727537199624-ee471d23c202?fm=jpg&q=85&w=1600&fit=max`. Responsive WebP variants are produced by the existing pipeline, without generated content or upscaling.
- The hotel image illustrates the general home category only. It is not assigned to any of the existing hotel listings, whose final identities and corresponding photographs remain to be supplied.
- The Miért éppen Montenegró? card retains the provisional client-supplied Sveti Stefan photograph. The Apartmanok card uses the existing client apartment-gallery photograph `public/images/apartmanok/rusztikus/images/ap3/rusztikus_9.JPG`, showing the sea-view terrace, instead of the previous exterior image. The individual apartment listings and their galleries are unchanged.


## Provisional Cetinje photograph — 2026-11-09

- Local original: `public/images/attractions/varosok/cetinje.jpg`.
- Photographer: Refik Mollabeqiri; [photo on Unsplash](https://unsplash.com/photos/v6_lyoCu7R8).
- The photographer identifies the location as Cetinje, Montenegro, and describes the subject as a local church. The website uses it as a provisional city illustration, pending a client-supplied replacement.
- Free use under the [Unsplash License](https://unsplash.com/license), verified on the individual photo page on 2026-11-09.
- Download: `https://images.unsplash.com/photo-1629293403651-7789f68ce158?fm=jpg&q=85&w=1600&fit=max`. Responsive WebP variants use the existing pipeline, without generative changes or upscaling.

The additional client-supplied photograph is retained as `public/images/attractions/nevezetessegek/lovcen-mauzoleum.jpg`, covered by the client-supplied photographs section above. Its description is pending. The card now uses the provisional exterior photograph credited below.


## Lovćen-mauzóleum exterior — 2026-11-09

- Local asset: `public/images/attractions/nevezetessegek/lovcen-mauzoleum-stock.jpg`.
- Photographer: **Ingo Mehling / Wikimedia Commons**.
- Source: [Njegos mausoleum frontside.jpg](https://commons.wikimedia.org/wiki/File:Njegos_mausoleum_frontside.jpg), taken 2025-06-08.
- License: [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/), verified on the file page 2026-11-09. The image and its derivatives remain under this license; the license applies to this image, not to the site's original code or unrelated assets.
- Downloaded the existing 1280 × 853 thumbnail: `https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Njegos_mausoleum_frontside.jpg/1280px-Njegos_mausoleum_frontside.jpg`.
- The Lovćen card links to its own photo page, where the author/source and license links and modification notice appear below the photograph; they are not repeated on the list card. The existing responsive pipeline creates resized WebP copies; the card displays a centered 4:3 crop via CSS. No generative changes or upscaling. The downloaded photograph is otherwise unchanged.
- The earlier client-supplied interior photograph is retained separately for potential later use. No placeholder description was added. The card opens a photo page with the title and credit, pending the client description.


## Additional client-supplied Sárga photographs — 2026-11-19

- Nine photographs supplied through the client’s shared Sárga folders: four garden views under `public/images/apartmanok/sarga/kert/` and five matched Apartment 1 interiors under `public/images/apartmanok/sarga/ap1-friss/`. The garden views are shared across the two existing galleries. Originals were copied into the corresponding common project folders.
- JPEG conversion/resizing and responsive WebP variants only; no generated imagery. Source-to-copy-to-web mapping is retained in private local manifests.
- A further 29 selected client photographs for the Sárga studios, Utjeha and Barna are prepared outside the public directory, pending data clarification and unit pairing. They are not published website assets.


## Aranypart and Petrovac client photographs — 2026-11-19

- Fourteen photographs supplied in the client’s explicitly separated lower/upper floor folders are used under `public/images/apartmanok/aranypart/also-szint/` (6 photos) and `public/images/apartmanok/aranypart/felso-szint/` (8 photos). They replace the earlier provisional gallery pairing; the cover uses the lower-floor living room.
- Eleven client-supplied photographs under `public/images/apartmanok/petrovac/friss/` replace the Petrovac gallery and cover. The cover shows the actual orange apartment building.
- Selected originals were copied into the corresponding common project folders. HEIC/HEIF conversion, orientation correction, resizing and responsive WebP derivatives only; no generated imagery or enlargement. Private manifests retain source/copy/web mapping.
- The newly shared Villa Vita folder contains 57 byte-identical originals already processed from the common folder; it does not add new website photographs or duplicate common-folder copies.
