# Information requiring owner verification

Everything company-specific lives in `src/content/business-facts.ts` and the four dictionaries. Please review the items below before launch.

## A. Confirmed by the owner (8 December 2026), now published
- Contact email: **inquiry@moroccanprivatelabel.com** (replaces orders@moroccanorganica.com)
- Address: **Rue El Bayrouni, 40150 Marrakech, Morocco** (Plus Code JW8W+XC8)
- Organic certification: **ECOCERT and USDA Organic** for certified ingredients. Wording says "certified organic ingredients / options", not "all products are organic".
- MOQ: **from 50 pieces per product reference**, final quantity confirmed in the quotation
- **COA and SDS with every batch**
- **In-house lab** for custom formulation
- Form delivery: **Web3Forms**

## B. Still to confirm or provide
1. **Legal identity** for the Legal Notice: registered company name, legal form, RC / ICE / IF numbers, legal representative. The page currently shows only the trading name.
2. **Web3Forms access key**: create it for inquiry@moroccanprivatelabel.com and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Then send one test inquiry from the live site.
3. **Packaging formats** actually stocked (glass dropper bottles, spray bottles, jars are described because they appear in your photos). Sizes and materials are not listed on purpose, and every page says formats are "confirmed in your quotation".
4. **Product lists per collection** (Private Label page chips: argan face oil, prickly pear serum, rose toner, black soap, ghassoul mask, sidr/indigo powders, hammam sets, etc.). Remove anything you don't offer.
5. **Branding/label design help**: the copy says you help apply the client's identity and review artwork. It does not promise a design studio service. Confirm, or tell us if you offer full label design.
6. **Shipping & payment logos**: taken from the current site. Confirm all six payment methods and six carriers are still current.
7. **Social accounts**: Facebook /moroccanorganica, Instagram /moroccanorganic, TikTok /@moroccanbeauty_shop are the sister brand's accounts. Keep, or replace with Moroccan Private Label accounts.
8. **Photo rights**: 8 of the photos come from moroccanorganica.com (see `docs/asset-inventory.md`). Confirm you own them. A dedicated shoot is strongly recommended (list in the asset inventory).
9. **Logo**: none existed (text only; favicon was the default Vercel icon). A typographic wordmark + emblem was created. Approve it or supply a designed logo.
10. **Privacy policy**: written for Moroccan Law 09-08 (CNDP) + GDPR rights. Have it reviewed, and declare the processing to the CNDP if required.
11. **Ingredient facts on the Benefits page**: written conservatively (traditional use vs. evidence kept separate, no medical claims). INCI for ghassoul ("Moroccan Lava Clay") and black soap ("Potassium Olivate (typical)") should match your COAs.
12. **Nila**: described as variable in composition, with a request to document it. Tell us what your nila actually contains so the description can be specific.
13. **Hammam / spa accessories**: kessa gloves are mentioned only as something a brand sources itself. Tell us if you supply them.

## C. Translation review (native speakers)
The FR, AR and ES versions are adapted, not literal. Points flagged by the translators:
- **French**: "marque privée" (private label) vs "marque blanche" (white label) are kept distinct in body text, and "marque blanche" is used in meta titles for search demand. Also check "DIP" (PIF) and "RSPC" (CPSR) abbreviations, "FDS" for SDS, and packaging vocabulary (PEHD, espace de tête, réducteur d'écoulement).
- **Spanish**: uses "tú" and Spain-specific terms ("higo chumbo", "ecológico", "lineal"). LatAm audiences may prefer "usted", "orgánico" and "tuna". Check "marca propia" vs "marca blanca" in meta tags, and EU regulatory terms (PIF, CPSR, "fecha de duración mínima").
- **Arabic**: Modern Standard Arabic. Check "علامة خاصة / علامة بيضاء", ingredient names (النيلة vs النيلة الهندية), the reading-time phrasing, the Gulf-style form placeholders, and the visual RTL rendering of mixed Arabic/Latin lines (brand names).

## D. Regulatory statements in articles (have a regulatory consultant skim)
- EU: Regulation (EC) 1223/2009 (Responsible Person, PIF kept 10 years, CPSR, CPNP), allergen labelling extended by Regulation (EU) 2023/1545 (dates stated in the "documents" article: 31 July 2026 / 31 July 2028).
- UK: Responsible Person established in the UK, SCPN notification.
- US: MoCRA (facility registration, product listing, adverse-event reporting, safety substantiation, small-business exemptions); FDA does not approve cosmetics.
- Statement that finished consumer cosmetics are "often outside the formal SDS obligation in some jurisdictions" (hedged).
- USDA Organic Integrity Database mentioned as a way to check certificates (supplier article).

## E. Old site, external links reviewed
- All CTAs that pointed to moroccanorganica.com ("Get Wholesale Catalog", "Our Story", hero heading) are **removed**. The new site has its own pages and conversion paths.
- One legitimate external link to **Moroccan Organica** is kept in the footer as the sister company.
- WhatsApp (wa.me/212648273228) and phone are kept.
- The old meta title "…Manufacturer | Wholesale Supplier" is replaced, to avoid competing with the sister wholesale sites.
