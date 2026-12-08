# Libelli: Digital Marketing Agency Website Prompt

## 1. Goal
Build a bright, confident, *interactive* website for **Libelli**, a digital marketing agency that runs social media, Meta and Google ads, websites, reels and AI follow ups for small businesses (clinics, property agents, salons, coaching institutes, fashion and D2C brands, restaurants) in India and abroad. Logo red and white, with near black ink. The page should feel like a social feed that is working for you: phones fill up with likes, enquiries pop in like notifications, and every price can be played with. Lively and modern, but always clear about what is sold and what it costs.

## 2. Tech Stack
```
React + Vite + TypeScript + Tailwind CSS + Framer Motion (motion/react) + lucide-react
```
Single page. No component libraries, no carousel, no map library.

## 3. Design system
```css
:root {
  --red: #E4001E;          /* logo red: buttons, signature bands */
  --red-deep: #B30018;     /* hover, pressed */
  --paper: #FFF7F4;        /* warm white, main background */
  --surface: #FBE9E4;      /* soft panels */
  --ink: #1C1012;          /* text, dark bands */
  --muted: #6B5E5F;        /* secondary text on paper */
  --on-red: #FFFFFF;
  --line: #EED6D0;
}
```
Contrast: ink on paper 17 to 1, white on red 4.9 to 1, muted on paper 5.6 to 1. No text under 14px.

Rounded and friendly like the logo: radius 20px on cards, 999px on buttons and chips. Soft shadow only under phones and the calculator.

## 4. Typography
```html
<link href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,400..800;1,700..900&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" />
```
- **Display:** Rubik 800 italic (matches the logo's heavy rounded italic), clamp(48px, 8vw, 120px), line height 0.95, letter spacing -0.03em.
- **Section headings:** Rubik 700, clamp(32px, 4.2vw, 60px).
- **Body:** DM Sans 400, 17px, line height 1.6.
- **Labels and prices:** DM Sans 700, 14px, uppercase, tabular numbers.

## 5. Buttons
- **Primary:** red pill, white DM Sans 700 16px, arrow that slides 4px on hover, presses 1px on click.
- **Secondary:** ink outline pill, fills ink on hover.
- **WhatsApp:** green pill with the real WhatsApp icon, used twice (hero, closing).

## 6. Sections

1. **Navbar:** paper, 72px, the Libelli logo left, links (Services, Industries, Pricing, Work, FAQ), `Book a free call` red pill right. Turns glassy with a shadow once scrolled.

2. **Hero, the live phone:** headline left, a big phone mock right showing a client post. **Signature interaction:** a row of niche chips (Dental, Real estate, Salon, Coaching, Fashion, Restaurant). Clicking one swaps the post in the phone, its caption and the enquiry notification ("Can I book for Tuesday?"). Likes count up, notification cards pop in one by one beside the phone.

3. **Platforms strip:** real logos of Instagram, Facebook, Meta, Google Ads, YouTube, WhatsApp, LinkedIn, sitting still in one row.

4. **Services, sticker grid:** six cards with an illustration each. Hover lifts the card and plays its little drawing (the reel plays, the funnel fills, the chatbot types).

5. **The ad budget calculator (interactive):** two sliders, ad budget and plan. Shows a live split: money to Meta or Google, fee to Libelli, GST, total. Default ₹10,000 + ₹8,000 = ₹18,000 plus taxes. Explains the rule without a paragraph.

6. **How a month goes:** three steps pinned while you scroll: Week one plan, Weeks two to four work, Month end report. Each step's drawing builds as you reach it.

7. **Industries:** six photo cards (a dental chair, a house, a salon, a classroom, a clothes rail, a cafe). Hover zooms the photo and shows a one line result.

8. **Pricing:** three plan cards (₹5,999 Starter, ₹11,999 Growth recommended, ₹19,999 Pro) with a toggle `Monthly plans | Single jobs` (10 posts ₹3,000, landing page ₹5,000, website ₹12,000, lead generation ₹10,000 a month).

9. **International:** a globe with India, UK and US pins and flight lines; USD price rows; `Hire us on Upwork, Fiverr or LinkedIn` with real logos.

10. **Work and results:** client logos, case cards and testimonials. **Only with real material from the client; left out otherwise.**

11. **FAQ:** accordion, six questions.

12. **Book a call:** short form (name, email or WhatsApp, business, plan, message) next to a drawing of a video call. Sends to a real endpoint.

13. **Footer:** big red band with the white logo, columns, socials, credits line.

## 7. Motion
One idea: things arrive like notifications.
- Hero: phone slides up, then notifications drop in, 0.15s apart, with a small spring.
- Numbers (likes, prices, calculator) count to their value.
- Cards lift 4px on hover; photos zoom 1.03; buttons press.
- Nothing fades in on every section scroll; no tilt, no carousel.
- `prefers-reduced-motion`: everything appears in place, counters show the final value.

## 8. Responsive
- **Mobile under 768px:** headline first, phone below at full width, niche chips scroll sideways with snap. Calculator sliders full width. Pricing cards stack, Growth first. A fixed bottom bar: `Book a call` and WhatsApp.
- **Desktop:** max width 1280px, red and ink bands full width.

## 9. Copy
Taken from the client brief (services, niches, India and USD prices, the ad budget rule) and the current Libelli page. Nothing invented: no fake clients, figures or reviews.

## 10. Never
Violet, gradients on text, glassmorphism cards, neon glow, stock "team high five" photos, fake testimonials, invented numbers ("500+ clients"), carousels, autoplay video with sound, lorem ipsum, real looking phone numbers that are not the client's.
