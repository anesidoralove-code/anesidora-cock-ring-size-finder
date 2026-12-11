# Anesidora Cock Ring Size Finder

A free, open-source, privacy-conscious circumference-to-diameter reference tool for adults. The interface is in English and works on phones and desktops. No dependencies, account, API, or backend are required. The source is split into HTML, CSS, and JavaScript; `cock-ring-size-finder.html` is a ready-to-upload single-file build of the same page.

## Try it locally

Open `index.html` in a browser. `styles.css` and `app.js` must remain beside it. Alternatively, open `cock-ring-size-finder.html` by itself.

## Publish on anesidoralove.com

1. Publish the three source files together under a route such as `https://anesidoralove.com/tools/cock-ring-size-finder/`, or upload the single-file build and use its URL. Verify HTTPS, mobile layout, and accessibility. A static directory is suitable; the site owner can choose the route.
2. Add a WordPress page that links to this URL, or embed the published tool with a Custom HTML block:

   ```html
   <iframe src="https://anesidoralove.com/tools/cock-ring-size-finder/" title="Anesidora cock ring size finder" loading="lazy" style="width:100%;height:1300px;border:0" referrerpolicy="strict-origin-when-cross-origin"></iframe>
   ```

   On narrow screens, use a taller frame or link to the standalone tool page. For search visibility, the standalone page contains readable guide and FAQ text; add a normal internal link to it from relevant articles. A same-domain standalone page is the preferred destination.
3. The page currently links to Anesidora's Penis Rings collection and four related guides. Three example product cards use images served from their Anesidora product pages. These are examples to explore, not automatic size matches; verify URLs and availability whenever you revise the page.
4. If your final public URL is stable, add a canonical link and optional structured data to `index.html` using that real URL. Confirm the page is crawlable through your server, robots.txt, CDN, and firewall.

The public source repository can live on GitHub, while the working tool is served from your own website. GitHub Pages has restrictions on hosting commercial sites. Keep the repository educational and avoid explicit imagery.

## How the calculation works

- The user selects the wearing position: penis only, or penis plus testicles.
- Enter a soft circumference; an erect measurement at the same position is optional.
- Convert inches to centimeters if needed (`cm = in × 2.54`).
- Calculate equivalent circular diameter (`diameter in mm = circumference in cm × 10 ÷ π`).
- Display both readings separately; if they differ by more than 10%, prompt a repeat measurement. This threshold is a usability prompt, **not** a clinical threshold or fit recommendation.
- The result is a geometric reference. There is **no automatic deduction** from the measured diameter and **no generic hard-ring size recommendation**. Stretch, adjustability, shape, and actual product fit range vary.

No visitor measurement is transmitted, stored, or logged by the JavaScript. A normal web server may still log ordinary page visits; do not add analytics collection of the entered values.

## Product matching extension

Add real recommendations only after verifying each Anesidora product's SKU-level data: wearing position, internal diameter or adjustable fit range, material and stretch behavior, opening shape, and reliable removal method. Do not apply another seller's chart to every Anesidora product. If a product lacks a verified fit range, show it as an option to inspect rather than an automated size match.

## Sources and boundaries

- [Primal Rings sizing guide](https://primalrings.com/pages/sizing-guide): string measurement and product-specific shape differences.
- [Lovehoney ring size guide](https://www.lovehoney.com/advice/sex-toys/cock-rings/cock-ring-size-guide.html): wearing position and circumference/π conversion. Its displayed table contains inconsistent values, so it was **not** encoded as a universal chart.
- [Sex Therapy London (NHS) guide](https://www.sextherapylondon.nhs.uk/sexual-difficulties/our-self-help-booklets/getting-and-keeping-erections/print): use and safety, including its 20-minute guidance and cautions on rigid rings.

This project is educational and cannot determine whether a particular product will be comfortable or safe for an individual. Remove a ring if there is pain, numbness, or concerning color change; consult a clinician about relevant medical conditions or medications.

## License

MIT; see [LICENSE](LICENSE). The Anesidora name and logo remain the brand owner's trademarks. The open-source license covers the code, not rights to use the brand identity.
