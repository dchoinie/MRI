# MRI website redesign: content plan

Mechanical Resources, Inc. (MRI), 20 Map Drive, Mankato, MN 56001. Phone 507-388-7774.

This plan is based on a full scrape of https://www.mrimankato.com/ on 10 Dec 2026. Every page, post and media file was pulled from the site's WordPress API, and every live page was fetched as visitors see it. The raw scrape is in [`/scrape`](../scrape/README.md).

---

## 1. What the current site contains

The site is WordPress with the Divi page builder. Most copy was written in early 2016 and hasn't changed since. Only the Contact page (Nov 2026) and Management page (Jul 2026) have been edited recently.

| Live page | URL | Content | Last edited |
|---|---|---|---|
| Home | `/` | 4-slide promo slider (all Lennox ads, text baked into images); "Plumbing, Heating & Cooling Experts"; 3 image buttons (Heating, AC, Plumbing); intro paragraph; specialization list; "Licensed, Bonded & Insured" | Sep 2016 |
| Services | `/new-services/` | Four short sections: Commercial, Residential, Service, Furnace/AC (the last duplicates the Furnace/AC page word for word) | Apr 2016 |
| Projects | `/new-projects/` | 78 past commercial clients as plain lists, grouped into Schools, Retail, Health Care, Commercial, Hotels/Apartments, Restaurants, Churches. No photos, dates or descriptions. | Mar 2016 |
| Products | `/new-products/` | Intro about quality and Energy Star rebates; 7 brands with one-line descriptions and logos | Apr 2016 |
| Furnace/AC | `/new-furnaceac/` | Lennox authorized dealer copy; free estimates; rebate paperwork help; preventive maintenance program | Apr 2016 |
| Safety & Awards | `/new-safety/` | Safety philosophy; ABC "Step" and "Platinum Step" awards; State of Minnesota safety grants | Mar 2016 |
| Management | `/new-management/` | 3 bios (Pat Lease, Joe Kratzke, Tim Tester), all using the same placeholder headshot | Jul 2026 |
| Specials | `/new-specials/` | **Broken.** Shows raw page-builder code. The offer image it was meant to show is a Lennox rebate flyer that **expired 10 June 2016**. | Jun 2016 |
| Contact | `/new-contact/` | Address, phone, "24 Hour Emergency Service Available", hours Mon–Fri 8:00am–4:30pm. No form, map or email. | Nov 2026 |

**Site-wide header and footer:** logo, company name, address, phone, a "Schedule Now 507-388-7774" van graphic, a 9-item menu, and "Copyright © 2026 Mechanical Resources Inc".

### Content that lives only inside images

None of this text can be read by search engines or screen readers:

- **Slider 1:** "When your heating and cooling system brings nothing but repair bills…" / "% interest. See us about no payments, no interest financing. We have the Lennox® financing solution…"
- **Slider 2:** "The Perfect Nap. Made possible by a Lennox® home comfort system."
- **Slider 3:** "We're just as trusty, without the wet nose. We're like your new best friend for home heating and cooling. When your system needs service, we'll be right by your side."
- **Slider 4:** "Lowers energy bills and raises the bar. The Ultimate Comfort System™."
- **Home buttons:** Heating / AC services / Plumbing.
- **Header graphic:** "Schedule Now 507-388-7774".
- **Expired Specials flyer:** Lennox rebates up to $1,700, Wi-Fi thermostat, zoning and PureAir add-on rebates, no-interest financing "until 2017". All of these offers are long past.

### Old pages still online

Nine pages from an earlier January 2016 version are still published and reachable, though not in the menu: `/home/`, `/services/`, `/projects/`, `/products/`, `/furnaceac/`, `/safety/`, `/management/`, `/contact/` and `/test/`. They are mostly earlier drafts of the live copy, with two exceptions:

- **`/management/`** lists **Tim Haley, Owner** (Master Plumber, Certified Backflow Tester, 25+ years, projects over $2M). He isn't on the live site. **Confirm whether he's still with MRI.**
- **`/test/`** is a lorem-ipsum contact template with a San Francisco address. It should be removed.

### Problems found

1. The Specials page shows broken code and an offer that expired in 2016.
2. Every browser-tab and search-result title starts with "New" (for example "New Services – Mechanical Resources Inc").
3. No page has a meta description.
4. Homepage links and the site's search-engine data point to a staging server (`a80b1a1db5.nxcli.io`), not mrimankato.com.
5. There's no contact or estimate form, no clickable phone number, and no email address anywhere.
6. Year-based claims are stale: "Over 25 years" was written in 2016.
7. All three team bios use the same placeholder headshot.
8. The project portfolio is names only, with no photos or project detail.
9. The only blog post is WordPress's default "Hello world!".
10. The Furnace/AC copy appears twice (on the Services page and the Furnace/AC page).

---

## 2. New site map

This is a full restructure, not a reshuffle of the old menu. The old site was organized around what MRI sells (Services, Products, Furnace/AC, Specials). The new one is organized around **who is visiting and what they came to do**. MRI has two very different audiences:

- **Homeowners.** They usually arrive with a problem: no heat, a leak, an old furnace. They want to know quickly whether MRI does the job, whether MRI is trustworthy, and how to get someone out. Most arrive on a phone, often from a search like "furnace repair Mankato".
- **General contractors, property managers and business owners.** They want proof that MRI can handle a commercial job, relevant past projects, and a way to send plans for a bid.

### Principles
1. **Split by audience first.** Residential and Commercial are separate sections with their own pages and calls to action.
2. **One page per service.** Each page targets a specific local search (e.g. "water heater installation Mankato"). This is the main lever for search traffic.
3. **Calls to action on every page.** The header always shows a tap-to-call phone number and a "Request an Estimate" button. On mobile, a bar fixed to the bottom of the screen shows **Call** and **Estimate**. The 24-hour emergency line is surfaced everywhere.
4. **Merge thin pages.** Products, Furnace/AC, Safety and Management were each a few paragraphs. Their content moves into the service pages and the About page, where it does more work.
5. **Only include content MRI can keep up to date.** No blog; a stale blog looks worse than none. "Specials" becomes an evergreen Financing & Rebates page plus an optional promo banner MRI can switch on and off.

### Navigation

```
Header:  [MRI logo]   Residential ▾   Commercial ▾   Financing   About ▾   Contact     📞 507-388-7774   [Request an Estimate]
Banner:  24/7 Emergency Service, call 507-388-7774   (thin bar above the header)
Mobile:  fixed bottom bar → [📞 Call]  [Request Estimate]
```

### Pages

```
/                                  Home
/emergency                         24-Hour Emergency Service         ← linked from the top banner on every page

/residential                       Home Services overview
  /residential/heating             Furnaces & heat pumps: repair, replacement, tune-ups
  /residential/cooling             Central air: repair, replacement, tune-ups
  /residential/plumbing            Repairs, fixtures, faucets, remodel plumbing
  /residential/water-heaters       Tank water heaters (A.O. Smith, State); tankless if offered
  /residential/radiant-heating     In-floor heat (Uponor)
  /residential/indoor-air-quality  Lennox Healthy Climate: filtration, humidity
  /residential/new-homes-remodels  Plumbing & HVAC for new builds, additions, remodels

/commercial                        Commercial overview: GC partner, capabilities, sectors
  /commercial/plumbing
  /commercial/hvac
  /commercial/design-build
  /commercial/service-agreements
  /commercial/request-a-bid        Upload plans and specs

/projects                          Portfolio, filterable by sector (schools, health care, retail…)
  /projects/[slug]                 Case studies (4–6 at launch, add over time)

/maintenance-plans                 Residential + commercial agreements (shared by both sections)
/financing                         Financing, Energy Star rebates, tax credits, rebate-paperwork help
/about                             Story, values, credentials, safety & awards, brands
  /about/team                      Leadership + crew
/careers                           Open positions / "always hiring" (confirm with MRI)
/contact                           Estimate form, phone, hours, map, emergency info
/service-area                      Towns served + map (phase 2: per-town pages if worthwhile)
/privacy                           Required once the site has forms and analytics
```

### What happened to each old page

| Old page | Where its content goes | 301 redirect to |
|---|---|---|
| Home `/` | New homepage (reworked) | n/a |
| Services `/new-services/` | Split into `/residential`, `/commercial`, `/maintenance-plans` | `/residential` |
| Furnace/AC `/new-furnaceac/` | `/residential/heating` and `/residential/cooling` | `/residential/heating` |
| Products `/new-products/` | Brand strip on Home and About; each brand also shown on its matching service page | `/about#brands` |
| Projects `/new-projects/` | `/projects` | `/projects` |
| Safety & Awards `/new-safety/` | Section of `/about` | `/about#safety` |
| Management `/new-management/` | `/about/team` | `/about/team` |
| Specials `/new-specials/` | `/financing` + optional promo banner | `/financing` |
| Contact `/new-contact/` | `/contact` | `/contact` |
| Legacy `/home/`, `/services/`, `/projects/`, `/products/`, `/furnaceac/`, `/safety/`, `/management/`, `/contact/` | Same as their `new-` equivalents above | Same targets |
| `/test/`, `/hello-world/` | Dropped | `/` |

---

## 3. Page-by-page content

Status key:
- **Reuse:** keep the existing copy, lightly edited.
- **Rewrite:** keep the facts, write new copy.
- **New:** content MRI needs to supply.

### Home
1. **Hero:** "Plumbing, heating & cooling for Mankato homes and businesses." Buttons: *Request an Estimate* and *Call 507-388-7774*. Background: a photo of the MRI building or a crew, not a stock image. (Rewrite)
2. **Trust bar:**
   - Licensed, Bonded & Insured (existing)
   - Lennox authorized dealer (existing)
   - 24-hour emergency service (existing)
   - BBB A+ (*needs checking*: the badge is in the site's image library but isn't shown anywhere)
   - Years in business (*needs the founding year*)
3. **"How can we help?"** Two large cards:
   - **Homeowners:** links to Heating, Cooling, Plumbing, Water Heaters, In-Floor Heat and Air Quality.
   - **Businesses & Contractors:** links to Commercial, Design-Build, Request a Bid and Projects.
4. **Why MRI:** three or four points drawn from existing copy: making the customer a priority, long-term relationships, design-build specialists, rebate paperwork handled for you. (Rewrite)
5. **Project highlights:** a carousel of client names and logos (Mankato Clinic, Gustavus, River Hills Mall…) linking to `/projects`. (Reuse)
6. **Financing teaser:** "No-payment / low-payment options on new systems", linking to `/financing`. (Rewrite)
7. **Reviews:** 3 testimonials. (New)
8. **Brand strip:** Lennox, Kohler, Moen, Delta, A.O. Smith, State, Uponor. (Reuse)
9. **Contact strip:** address, hours, phone, emergency line, map. (Reuse)

### Emergency `/emergency` (new)
- **Content:** what counts as an emergency (no heat, burst pipe, water heater leak), what to do before help arrives (shut-off valves, breaker), and the phone number in large type.
- **Needs from MRI:** whether there's a separate after-hours number, and whether there's an after-hours fee.

### Residential overview + 7 service pages
Every service page uses the same template:

| Section | Content |
|---|---|
| Hero | Service name + "in Mankato & surrounding area", call and estimate buttons |
| What we do | Repair · replacement · installation · maintenance, as relevant |
| Signs you need us | 4–6 symptoms; these phrases also match what people search for |
| Equipment we install | Relevant brand(s): Lennox for HVAC, A.O. Smith/State for water heaters, Uponor for radiant, Kohler/Moen/Delta for fixtures |
| Rebates & financing | Short block linking to `/financing` |
| FAQ | 4–6 questions |
| Call to action | Estimate form or call |

**Source copy:** the old Services, Furnace/AC and Products pages supply the facts. The rest is **new**, so MRI needs to confirm what they actually offer under each heading (see question 3).

### Commercial overview + 4 service pages
- **Overview (rewrite):** "Mechanical contractor for Southern Minnesota's general contractors and businesses." Covers working with GCs, quality communication, new construction, remodels and additions.
- **Sectors served:** schools, health care, retail, restaurants, hospitality and multifamily, churches, offices. Each sector links to the filtered portfolio. (Reuse from the project list.)
- **Design-build (rewrite):** the existing design-build paragraph, expanded with how the process works from start to finish.
- **Service agreements (rewrite):** preventive maintenance for commercial buildings.
- **Request a bid (new):** a form with company, contact, project name, location, bid date and plan uploads. Submissions go to the estimating contact (Joe Kratzke or Pat Lease, to be confirmed).

### Projects
- **Grid (reuse):** all 78 past clients, filterable by sector.
- **Case studies (new):** 4–6 at launch, each with client, location, scope, year and photos.
- **Needs checking:** clients that have since closed or rebranded (Blockbuster Video, Gander Mountain, Music Mart, J. Long). Options: drop them, or keep them under "past work".

### Maintenance Plans (rewrite + new)
- **Existing:** "routine maintenance service agreement, whether residential or commercial", and the preventive maintenance program that Joe Kratzke promotes.
- **Needs from MRI:** what each plan includes, how many visits a year, the price or "call for pricing", and any member perks (priority scheduling, discounts).

### Financing & Rebates (rewrite + new)
- **Existing:** help finding Energy Star products that qualify for rebates, and filling out the rebate forms.
- **New:**
  - The current Lennox financing offer.
  - A link to the energystar.gov tax-credit page.
  - Utility rebates for the area. *Which utility serves MRI's customers is unconfirmed*, so ask MRI rather than guessing.
- **Promo banner:** an optional banner MRI can switch on for a current offer, with an expiry date so it hides itself when the offer ends.

### About
- **Story (new):** founding year, how the company started, values. Built from the homepage intro plus input from MRI.
- **Credentials:** Licensed, Bonded & Insured; Lennox dealer; BBB (check first); licences.
- **Safety & awards (reuse):** the existing safety copy and the ABC Step / Platinum Step awards.
- **Brands (reuse).**

### Team (reuse + refresh)
- **Bios:** Pat Lease, Joe Kratzke and Tim Tester. Replace dated phrases like "since 1992" with "30+ years", worded once MRI confirms.
- **Needs from MRI:** whether Tim Haley should be included, any crew members to add, and real photos.

### Careers (new; optional)
Trades companies are almost always hiring, so a simple page with "We're hiring plumbers & HVAC techs" and an application form usually earns its place. Include it only if MRI wants it.

### Contact
- **Reuse:** address, phone, hours (Mon–Fri 8:00am–4:30pm), 24-hour emergency line.
- **New:**
  - An estimate form with a Residential/Commercial toggle that sends each type to the right person.
  - A map and an email address.
  - Office photo: the existing building photo works well here.

### Site-wide SEO & technical
- **Titles and descriptions:** a unique search title and description for every page. Fix the current "New …" titles.
- **Structured data:** a LocalBusiness/HVACBusiness and Plumber listing in the page code with name, address, phone, hours and service area, so Google can show them directly.
- **Redirects:** 301 redirects for every old URL (table in §2).
- **Image text:** no text inside images; all copy as real text with alt text on every image.
- **Google Business Profile:** keep its hours, phone and website link consistent with the new site.

---

## 4. Images

### Saved from the current site
All 43 images in the site's media library were downloaded at full original resolution to [`/scrape/images`](../scrape/images). The filenames are prefixed with the upload month (e.g. `2016-03_MRI_Dog.png`). The live pages don't use any image outside that library, so this is everything.

| Image | Size | Usable in the new site? |
|---|---|---|
| **MRI logo** `2016-01_mriLOGO.gif` | 282×115 GIF | **Not as-is.** Too small and blurry for modern screens. The design is simple: red/black "MRI" lettering, the company name, and pipe-style lines. **Recommendation: redraw it as an SVG** matching the original, for MRI to approve. The building sign shows the same mark. |
| **Building exterior** `2016-01_mrioffice.jpg` | 640×480 | **Yes, at small sizes:** About, Contact, footer. Too small for a full-width hero. `mribuildingbkg.png` is the same photo faded out, so skip it. |
| **BBB A+ seal** `2016-03_mribbb.gif` | 137×52 | Don't reuse the image. If MRI is still BBB-accredited, BBB provides an official live seal to embed instead. |
| **Lennox product group** `lennox_product_group.jpg` + the product photos inside the slider ads | 551×348 | Reusable at small sizes on the Heating/Cooling pages. |
| **HVAC stock photo** `2016-03_hvac.jpg` | 580×265 | Low resolution; placeholder at most. |
| **Brand logos** (Lennox, Kohler, Moen, Delta, A.O. Smith, State, Uponor) | 650×256 PNG, plus 120×60 GIFs | Usable as a fallback. Better: download the current official logos from each manufacturer's public press or dealer page (free, a few minutes' work). |
| **Homepage slider ads** (Duct Tape, Baby, Dog, Lowers Bills) | 1778×440, text inside the image | **Don't reuse.** They're 2016 Lennox ads with the text baked into the picture. The copy is saved in §1 if any lines are worth keeping. |
| **Specials flyer** `MRI-LENNOX-OFFER(.png/-BW)` | 2293×5283 | **Don't reuse.** The offer expired in 2016. |
| **Home buttons, van graphic, headshot placeholders, backgrounds, nav bars** | various | Discard. They're old design elements, replaced by the new design system. |

### Who provides what
We won't be doing a photo shoot. MRI supplies its own photos and files; the asset list in §5 tells them what helps most. What we can handle without MRI:

| Item | How we handle it |
|---|---|
| Brand logos (Lennox, Kohler, Moen, etc.) | Download current official logos from each manufacturer's website. |
| Icons | Use the lucide icon set already installed in the project. |
| Logo | Only if MRI has no original file: redraw it as an SVG from the saved GIF and the building sign, for MRI to approve. |
| Generic photos (technician at a furnace, new bathroom) | Licensed stock photos, used sparingly, never presented as MRI's own team or work. |
| Anything MRI doesn't send | The design must look good without it: pages fall back to icons, brand imagery or stock photos, and team bios work without headshots. |

---

## 5. Questions and requests for MRI

### A. Content: information we need

**Company**
1. What year was MRI founded? We'll use it for a "years in business" claim. The current site's "over 25 years" was written in 2016.
2. In a few sentences, how did the company start, and what do you want customers to know about you?

**People**
3. Who are the current owners? The old site lists Tim Haley as an owner alongside Pat Lease; is he still with MRI?
4. Staff directory: who should appear on the Team page? For each person, please send their name, title, years in the trade, and any licences or a short bio. The current bios for Pat Lease, Joe Kratzke and Tim Tester can be updated rather than rewritten.

**Services and area**
5. What's the full list of services you offer? For example: furnaces, heat pumps, central air, boilers, ductless mini-splits, in-floor heat, water heaters (tank and tankless), water softeners, plumbing repair, drain cleaning, backflow testing, commercial refrigeration. Please also say which ones are residential, commercial or both.
6. Which towns and counties do you serve?
7. Are the brands still current: Lennox, Kohler, Moen, Delta, A.O. Smith, State and Uponor? Any to add or remove?

**Contact and hours**
8. What email address should appear on the site?
9. Are the hours still Mon–Fri 8:00am–4:30pm?
10. Emergency service: is it 24 hours for every customer, or only maintenance-plan customers? Is there a separate after-hours number, or an after-hours fee?

**Credentials**
11. Which licences and certifications should be listed? For example: MN plumbing/mechanical licence numbers, Master Plumber, NATE-certified technicians.
12. Are you still BBB-accredited? (The site has an "A+" badge saved but doesn't show it.)
13. Any awards or memberships besides the ABC "Step" and "Platinum Step" safety awards? What years were those awarded?

**Pricing and offers**
14. What do your maintenance plans include (visits per year, perks), and should prices be shown or "call for pricing"?
15. Who are your current financing partners, and what are the offers? Which utility companies serve your customers, so we can point them to the right rebates?

**Past work and reviews**
16. Your current site lists 78 past commercial clients. Should any be removed? Some have since closed, e.g. Blockbuster Video, Gander Mountain.
17. Do you have customer testimonials we can quote, or a Google Business profile we can link to?

### B. Features: what the site should do

1. **Residential estimate form:** should homeowners be able to request an estimate online? Who should receive the requests?
2. **Commercial bid request form:** should contractors be able to send plans and specs through the site? Who should receive them, and is there a file-size limit on what you can accept by email?
3. **Online scheduling:** your old site says "Schedule Now". Do you want customers to book service appointments online, or just send a request that you call back about? If you use scheduling software already, which one?
4. **Project portfolio:** do you want individual project write-ups with photos (e.g. "Mankato Clinic remodel"), or just the client list? If write-ups, which 4–6 projects should come first?
5. **Job listings:** are you hiring? Should the site have a Careers page with an application form?
6. **Reviews:** should the site show reviews, either ones you send us or ones pulled from Google?
7. **Promotions:** do you want a banner you can switch on for seasonal offers? Who at MRI would update it?
8. **Service area pages:** do you want separate pages for each town you serve (helps with local Google searches), or one page listing them all?
9. **Making your own updates (content management system):** do you want to be able to update the site yourselves after launch, without contacting us? A content management system (CMS) gives you a simple login for editing text, photos, staff, promotions and job listings. If updates will be rare, we can make them for you instead, which keeps the site simpler and cheaper to run. If you do want a CMS:
   - Who at MRI would make the updates, and how comfortable are they with tools like WordPress, Facebook or Google Business?
   - What would you expect to change most often? For example: hours, promotions, team members, job openings, project photos.

### D. Domain and hosting

The new site is a different system from the current one. Launching it means changing the domain's settings to point at the new site, so we need access to wherever **mrimankato.com** is registered and managed. The current site is hosted with Nexcess (the server address appears in the site's code), but that doesn't tell us who controls the domain.

1. **Who built and manages your current website?** Is that company still involved, and do you have a contract or monthly fee with them?
2. **Where is the domain mrimankato.com registered** (e.g. GoDaddy, Network Solutions, Google/Squarespace, Namecheap)? Is the account in **MRI's name**, or the web company's?
3. **Do you have the login** for the domain account? If not, can you ask your current web company for access, or to transfer the domain into an account MRI owns? It should belong to MRI, whoever builds the site.
4. **Who should have access?** We'll need access to that account, or someone at MRI who can make the changes with us at launch.
5. **Email on the domain:** do you use @mrimankato.com email addresses? If so, who provides them (Microsoft 365, Google Workspace, the web host)? Moving the website must not interrupt email, so we need to know before changing any domain settings.
6. **Renewal dates:** when do the current hosting and domain renew? This lets us time the launch so you aren't paying for two hosts longer than necessary, and the domain doesn't lapse.

### C. Assets: files we need from MRI

**Must have**
1. **Logo files:** the highest-quality version you have, ideally a vector file (.ai, .eps, .svg or .pdf). If you don't have one, ask whoever made your building sign, vehicle lettering, business cards or shirts; they almost always keep the original. If none exists, we can redraw it for your approval.
2. **Staff headshots:** for everyone on the Team page.
3. **Building exterior photo:** a current one. The site's existing photo is small and probably over 10 years old.

**Would make the site look much better** (in rough order of impact)
4. **Photos of your crew at work:** installing a furnace, plumbing rough-in, a commercial job site.
5. **Before-and-after photos:** a furnace or water heater replacement, a bathroom remodel.
6. **Commercial project photos:** for any client you'd like featured.
7. **Your vans or trucks:** with the MRI lettering visible.
8. **Shop or office interior:** shows a real, established business.
9. **Lennox dealer marketing materials:** as an authorized Lennox dealer, you can log into Lennox's dealer portal and download current product photos and logos. Please download them, or let us know who can.
10. **Certificates and awards:** photos or scans of licences, award plaques and the ABC safety awards.
11. **Brand colours or guidelines:** if you have them, e.g. from your sign or vehicle-wrap vendor.

**Tips for photos**
- Phone photos are fine. Use a recent phone, in good daylight, and shoot **landscape (sideways)** where possible.
- Send originals by email or a shared folder. Photos sent by text message get compressed and look blurry on the website.
- Headshots: plain background, shoulders up, the same setting for everyone so they match. Company shirts look great.
- Job photos: tidy the area first, avoid customers' faces or house numbers, and leave some space around the subject.
- More is better. Send 20 and we'll pick the best 5.
