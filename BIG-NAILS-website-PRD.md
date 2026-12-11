# BIG NAILS Website PRD

11 Dec 2026

## Instructions for the coding agent

- Read this whole PRD first and reply with a build plan before writing any code.
- Stack: Astro (or Next.js with static export), Tailwind CSS, deployed on Cloudflare Pages (free plan). Do not use Vercel.
- Build in stages: project setup, then Home, Gallery, Services, Bridal, Contact. Stop after each stage so it can be reviewed.
- Keep all text, prices and gallery data in one editable `content.json` (or a headless CMS), not hard-coded in components.
- Use placeholder images until the client's photos arrive. Never invent services, prices, reviews or testimonials.
- Copy the name, address, phone and hours exactly from the Business snapshot below.
- Put no passwords or API keys in the code.
- Treat the Delivery checklist as the definition of done.

## Overview

BIG NAILS is a 5.0-rated nail art and make-up studio in Raj Nagar Extension, Ghaziabad, and its Google listing shows no website. This PRD defines a mobile-first website that turns local Google searches and Instagram or WhatsApp traffic into WhatsApp bookings and walk-ins.

The studio already has proof (416 reviews) and steady demand. The site's job is to show the work, state services clearly, and make booking one tap.

## Business snapshot

Taken from the verified [Google Business listing](https://business.google.com/v/big-nails/05134264382567519075/09e9/_?caid=24391991222&agid=201134121309), as of 11 Dec 2026.

| Item | Detail |
| --- | --- |
| Name | BIG NAILS, "A Nail Art & Make-Up Studio by NS Exclusive Nail Studio" |
| Category | Nail salon |
| Address | Shop No LG 54, KW Delhi-6 Mall, NH58 Bypass, Vikas Nagar, Raj Nagar Extension, Ghaziabad, UP 201017 |
| Phone | +91 76691 71719 |
| Hours | Mon-Sun, 10:00 AM to 10:00 PM |
| Rating | 5.0 from 416 Google reviews |
| Services listed | Nail extensions, acrylic nails, manicures, eyelashes, make-up and hair, bridal make-up, custom nail sets |
| Payments | Google Pay, NFC mobile payments |
| Booking today | WhatsApp link, attached to Google posts |
| Google posts | Bridal nails, premium extensions, festive nails, custom sets (latest 17 days ago) |
| Website | None shown on the listing |

## Goals and success metrics

The primary goal is more WhatsApp booking enquiries. Targets below are proposed starting points to confirm with the owner.

| Goal | Metric | Proposed target (90 days) |
| --- | --- | --- |
| More bookings | WhatsApp button taps per month | Track baseline, then +30% |
| More walk-ins | "Get directions" and call taps | Track baseline, then +20% |
| Show the work | Gallery views per session | 3 or more |
| Be found locally | Rank for "nail salon Raj Nagar Extension" | Top 3 in the map pack |
| Fast on mobile | Largest Contentful Paint on 4G | Under 2.5 s |

## Target audience

The site serves women in Ghaziabad and nearby Delhi NCR who search on a phone and decide from photos and reviews. Reviews on the listing describe repeat clients bringing detailed nail art references, so design-led customers matter most.

- **Regular nail clients:** want to see recent work, check hours, and book fast.
- **Event and bridal clients:** want bridal nails, make-up and lashes in one place, and need to book ahead.
- **First-time visitors:** compare salons on Google, then check photos, rating and location before calling.

Age range, budget bracket and mall footfall mix are assumptions to confirm with the owner.

## Site map

A lean five-page site keeps the build short and mobile navigation simple.

| Page | Purpose | Key content |
| --- | --- | --- |
| Home | Convince and convert in one scroll | Hero with best work, 5.0 rating badge, service highlights, review snippets, Book on WhatsApp button, hours, map |
| Services | List what is offered | Nail extensions, acrylic, manicures, nail art, custom sets, eyelashes, make-up and hair, bridal; price column if owner agrees |
| Gallery | Act as the portfolio | Filterable grid: Extensions, Nail art, Bridal, Festive, Custom |
| Bridal | Capture high-value event bookings | Bridal nails and make-up packages, enquiry form, WhatsApp button |
| Contact | Make visiting easy | Address, mall landmark, map embed, directions link, phone, WhatsApp, hours |

## Features and requirements

Priority: P0 ships at launch, P1 follows within a month of launch.

| Feature | Requirement | Priority |
| --- | --- | --- |
| WhatsApp booking | Sticky button on every page, opens the studio's existing WhatsApp link with a prefilled message naming the service | P0 |
| Tap to call | Call button using +91 76691 71719 | P0 |
| Directions | Button opening the studio's Google Maps location | P0 |
| Gallery | Fast-loading, filterable photo grid with lightbox | P0 |
| Services list | Grouped by category, each with a Book button | P0 |
| Hours and open-now | Hours shown on Home and Contact, with an "Open now" label | P0 |
| Google reviews | Rating badge and a few reviews, shown through Google's own embed or with the reviewer's permission | P0 |
| Bridal enquiry form | Name, date, phone, requirements, sends to WhatsApp or email | P1 |
| Instagram feed | Latest posts, if the studio has an account | P1 |
| Offers banner | Owner-editable festive or seasonal offer | P1 |
| Simple content editing | Owner updates gallery, prices and offers without a developer | P1 |
| Online slot booking | Calendar booking with payment | Later, only if the owner wants it |

## Content needs

The site depends on content only the studio can supply. The listing has photos, but the owner's originals will look sharper than Google's compressed copies.

- 30 to 50 original photos of finished work, sorted by category, with client consent for any visible faces
- Logo and brand colours, if they exist
- Full service list with prices, or a decision to show "starting from" prices
- Short studio story and the team's names, if they want them shown
- Bridal package details and typical lead time
- Instagram handle and any existing social links
- Permission to display named customer reviews, or a decision to use Google's embed only

## Local SEO

Most customers will find BIG NAILS through Google Maps, so the site must match the Google listing exactly and support it.

- Use the same name, address and phone number as the listing on every page (name, address, phone consistency)
- Add LocalBusiness structured data with address, hours, phone, geo coordinates and rating
- Write page titles around real searches, such as nail extensions in Raj Nagar Extension, Ghaziabad, and bridal nails Ghaziabad
- Link the website from the Google Business Profile, which currently shows none
- Embed a Google Map on Contact and name the mall (KW Delhi-6) as the landmark
- Keep one distinct page per major service group so each can rank for its own search
- Use descriptive image file names and alt text for every gallery photo
- Keep posting on Google, since the listing already shows regular posts

## Design direction

The design should let the nail photography lead, with a clean, feminine and premium feel that matches the studio's "Premium Nails" wording.

- **Mobile first:** most visitors arrive from Google or Instagram on a phone
- **Look:** light background, one soft accent colour taken from the logo, large photos, rounded buttons
- **Type:** one elegant display font for headings, one clean sans-serif for body text
- **Conversion:** a green "Book on WhatsApp" button fixed at the bottom of the screen on every page
- **Trust:** the 5.0 rating and review count sit near the top of Home
- **Speed:** compressed WebP images, lazy loading, no heavy sliders
- **Accessibility:** readable contrast, alt text on photos, tap targets of at least 44 px

## Tech stack and hosting

A static site is the right size here: fast, cheap to host, and nothing for the owner to maintain. This is a proposal, open to the developer's preference.

| Area | Proposal |
| --- | --- |
| Framework | Astro, or Next.js with static export |
| Styling | Tailwind CSS |
| Content editing | A headless CMS with a free tier, or a simple editable JSON file for gallery and prices |
| Forms | None by default; WhatsApp and call buttons do the job. If a form is needed, messages go to the client's email, it is tested, and a short privacy note is added |
| Hosting | Cloudflare Pages, free plan |
| Hosting account | Decide and write down whose Cloudflare account hosts the site |
| Domain | Bought in the client's name with their email; auto-renew on, paid from the client's payment method; www and non-www both open over https |
| Code | GitHub repo with a copy for the client; no passwords or API keys in the code; 2FA on hosting and code accounts |
| Analytics | Google Analytics 4 plus click events on the WhatsApp, call and directions buttons |
| Images | WebP, resized at build time, each file well under 25 MiB |

Cloudflare Pages' free plan allows 25 MiB per file and 500 builds a month, and its terms forbid collecting card details on the site, so any video is hosted on YouTube. Vercel's Hobby plan is for personal, non-commercial use only, so it is not used for a client site.

## Timeline and delivery checklist

The build takes about 3 weeks from content handover, assuming the owner supplies photos and prices in week 1.

1. **Before week 1:** written agreement (pages, price, delivery date, revisions) and advance received
2. **Week 1:** collect content from the client, pick colours and fonts
3. **Week 2:** design Home and Gallery, build all pages, connect WhatsApp, call and map buttons
4. **Week 3:** client review, fixes, speed and mobile testing, SEO setup
5. **Launch:** deploy on Cloudflare Pages, connect the client's domain, set up Google
6. **Handover:** client approves, balance received, logins and renewal date passed on

**Delivery checklist.** Tick each stage's items before moving to the next. Every item must be done before the site is handed over.

**1. Before building**

- [ ] Written agreement (a message is fine): pages, price, delivery date, number of revisions
- [ ] Who pays for the domain and yearly costs; what upkeep is included after delivery and what costs extra
- [ ] Advance received
- [ ] Who owns the finished site and files, and when ownership passes to the client (on final payment)
- [ ] Business name, address, phone, hours, services, prices, photos and logo collected from the client
- [ ] Client confirmed they own the business and approved the name, claims and offers going on the site
- [ ] Scope is simple pages only; logins, online payments and booking systems are quoted separately
- [ ] Invoice or receipt for every payment; ask a CA whether GST or income tax rules apply

**2. Build**

- [ ] Looks right on a phone
- [ ] WhatsApp, call and map buttons work, and analytics events fire on them
- [ ] Page titles and descriptions mention the business, what it does and the city
- [ ] Only photos and text you or the client have the right to use
- [ ] Images compressed
- [ ] No passwords or API keys in the code
- [ ] Client checked name, phone, address and hours against their real details
- [ ] Every link and button works; no placeholder text left
- [ ] Each page has a title, one main heading and alt text on images
- [ ] Favicon and a preview image, so the link looks right when shared on WhatsApp
- [ ] Text is large enough and easy to read against the background
- [ ] Contact form only if needed (see Tech stack); otherwise WhatsApp and call buttons
- [ ] Google PageSpeed Insights checked on mobile, page loads fast
- [ ] Testimonials or reviews are real and used with permission, never invented

**3. Go live**

- [ ] Deployed on Cloudflare Pages
- [ ] Decided and written down whose Cloudflare account hosts the site
- [ ] Domain bought in the client's name, with their email
- [ ] Domain connected, site opens with https; both www and non-www addresses open it
- [ ] If the client already has email on that domain, existing DNS records (especially email) copied before changing nameservers
- [ ] Domain auto-renew is on, paid from the client's payment method
- [ ] 2FA on your hosting and code accounts
- [ ] Site code saved in a GitHub repo, with a copy for the client
- [ ] No card details collected and no large videos or files on the site; video is hosted on YouTube

**4. Show up on Google.** Appearing in search can take days or weeks, and ranking is never guaranteed. Do not promise the client the top spot.

- [ ] Site added to Google Search Console and ownership verified
- [ ] Sitemap submitted (sitemap.xml)
- [ ] Indexing requested for the home page
- [ ] Google Business Profile claimed or created by the client, with the website link added
- [ ] Name, address and phone identical on the site and on the Google Business Profile
- [ ] After a week, search site:theirdomain.com on Google to confirm pages are indexed

**5. Hand over**

- [ ] Tested on two phones and a laptop, every button clicked
- [ ] Client has approved it
- [ ] Balance received
- [ ] Client has their domain login and knows the renewal date
- [ ] Logins passed on safely, and the client changes the passwords after handover
- [ ] Written note of what you maintain, what costs extra, and how to reach you for fixes
- [ ] Reminder in your calendar to check in before the domain renews
- [ ] Asked for a testimonial and permission to show the site in your portfolio

## Assumptions, open questions and out of scope

The listing does not say what the owner wants from the site, so these need confirming before design starts.

Open questions:

- [ ] What is the main goal: more WhatsApp bookings, more walk-ins, or bridal enquiries?
- [ ] Is there an existing logo, brand colour or Instagram account?
- [ ] Will prices be shown, and if so, fixed or "starting from"?
- [ ] Does the studio want online slot booking, or is WhatsApp enough?
- [ ] Who supplies the photos, and how often will they be updated?
- [ ] Is the WhatsApp number the same as +91 76691 71719?
- [ ] Budget, deadline and who owns the domain and hosting?
- [ ] Is NS Exclusive Nail Studio a parent brand, and should it appear on the site?

Assumptions: the listing's hours, phone and address are current; WhatsApp is the main booking channel; the owner wants a simple site, not an online store.

Out of scope at launch: online payments, product sales, customer accounts, loyalty programs, multilingual versions.
