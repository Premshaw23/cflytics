# CFlytics Image Asset Prompts

## Image Direction

Keep imagery minimal and product-focused. CFlytics is an analytics tool, so use real interface screenshots for charts and dashboards; generated charts can contain misleading data or garbled labels.

Use Lucide icons for feature cards rather than creating separate illustrations for each feature. Do not use generated art for profile avatars, contest data, or rating charts.

### Shared style direction

Append this style description to each prompt:

> Minimal, mature SaaS visual design for a competitive programming analytics product. Restrained charcoal, warm off-white, and a subtle teal accent. Precise geometry, generous negative space, soft natural lighting, crisp edges, understated and trustworthy. Flat, editorial product-brand aesthetic; no excessive gradients, glow, glass effects, or visual clutter. Designed to remain clear at small sizes.

## Recommended Assets

| Asset | Priority | Suggested size or format |
|---|---:|---|
| Open Graph / social sharing image | Required | 1200 × 630 |
| App icon / favicon | Required | SVG, plus 512 × 512 PNG |
| Product screenshots | Recommended | Capture from the actual app |
| Blog cover images | Optional | 1600 × 900 |
| Empty-state illustrations | Optional | SVG or transparent PNG |
| About-page decorative image | Optional | 1600 × 1000 |

## Supplied Images in the Website

These supplied images are now installed and used:

| Website use | Public asset | Selected source |
|---|---|---|
| Header, dashboard sidebar, favicon, and app metadata logo | `public/brand-icon.png` | `Code Brackets and Rising Chart-3.png` |
| Landing page product preview | `public/dashboard-preview.png` | `CFlytics Analytics Dashboard Mockup-4.png` |
| Open Graph and social sharing image | `public/og-cflytics.png` | `CFlytics Analytics Dashboard Banner.png` |

The copied assets were resized for web delivery. The dashboard preview is 960 × 540, the app icon is 512 × 512, and the social image is 1200 × 627.

The other supplied images were not added because they duplicate the selected logo or chart artwork, or use a busier visual style and promotional copy that do not fit the restrained design direction. Avoid using a decorative growth chart as real analytics data.

## Prompts

### 1. Social Sharing Image / Open Graph

> Create a polished 1200 × 630 social sharing image for “CFlytics,” a Codeforces analytics and practice platform. Use a simple editorial layout: the product name “CFlytics” on the left, a short subtitle “Codeforces analytics and practice tools,” and a subtle abstract rating-progression line or grid motif on the right. Keep the composition spacious and legible, with strong contrast and room around all text. Use the shared style direction. Do not invent statistics, rankings, user names, charts with labels, badges, or other product claims.

If the image generator struggles with text, generate the background and graphic **without text**, then add the real text in Figma or another design tool.

### 2. App Icon / Favicon Concept

> Design a distinctive square app icon for CFlytics, a competitive programming analytics platform. Create a simple geometric mark combining a subtle code-bracket idea with a rising data line. Use no letters or words. The mark must be recognizable at 16 × 16 pixels, work in one color, and have a clean silhouette on both light and dark backgrounds. Center the icon with ample safe space. Avoid gradients, tiny details, shadows, and generic trophy imagery. Deliver as a vector-style design suitable for SVG recreation.

Treat the generated image as a **concept**; recreate the final mark as SVG for sharpness and accessibility.

### 3. Product Showcase Image

Best option: take a screenshot of the real dashboard and frame it in a design tool. If you need a supporting illustration, use this prompt:

> Create a clean, realistic desktop product-showcase composition for a competitive programming analytics web app. Show a neutral browser-window frame with a restrained sidebar, a rating-history chart, a few compact metric cards, and a recent-activity list. Use placeholder blocks rather than readable text or numbers. Keep the interface understated, accurate-looking, and secondary to the product. No floating UI cards, impossible chart axes, fake logos, legible fabricated metrics, or decorative 3D objects. Use the shared style direction.

### 4. Blog Cover Template

> Create a reusable 16:9 editorial cover image for a technical article about competitive programming practice and performance analysis. Use one clear abstract visual related to algorithms, structured data, or a rating trend, with broad empty space for a title to be added later. Keep the visual calm, minimal, and consistent with a professional software product. No text, code snippets, numbers, logos, people, or fake dashboard interface.

Reuse the template by changing only the central abstract subject for each article.

### 5. Empty-State Illustration: No Submissions

> Create a small, friendly, minimal illustration for an analytics dashboard empty state when no submission history is available. Show a simple outlined chart with an empty timeline and one subtle starting point. Use a transparent background, restrained monochrome lines, and one muted teal accent. Keep the illustration calm and professional, not playful or childish. No text, numbers, axes labels, gradients, or shadows.

### 6. Empty-State Illustration: No Saved Problems

> Create a small, minimal illustration for a competitive programming app’s empty bookmarks state. Show a simple outlined bookmark beside a single problem-card shape, with ample negative space. Use a transparent background, clean monochrome strokes, and one muted teal accent. Professional and understated. No text, numbers, gradients, 3D effects, or decorative clutter.

### 7. About-Page Supporting Image

> Create a wide, subtle editorial illustration about deliberate learning and progress in competitive programming. Use a few precise lines, nodes, and connected paths suggesting problem-solving and measured improvement. Keep it abstract, low contrast, and suitable beside explanatory text on a professional SaaS About page. Use the shared style direction. No people, trophies, robots, code text, charts with invented data, or dramatic lighting.

## Negative Prompt

Use this where supported:

> No fake metrics, invented labels, garbled text, random letters, watermarks, unrelated logos, busy backgrounds, neon colors, excessive gradients, glowing effects, glassmorphism, 3D icons, stock-photo clichés, or clutter.

## Recommended Starting Set

Create the **Open Graph image** and **SVG icon** first. Capture real screenshots for the product showcase. Add blog covers or empty-state illustrations only if those pages need them; they are optional, not prerequisites for a polished site.
