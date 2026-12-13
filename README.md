# Bhosale Agro Mart

Bhosale Agro Mart is a static, multi-page agriculture website that presents the business, its agricultural products and services, farmer resources, partnership opportunities, and enquiry options.

## Pages

The site is served directly from the repository root and currently includes:

- Home — `index.html`
- About Us — `about.html`
- Agriculture Solutions — `agriculture-solutions.html`
- Agro Consultancy — `agro-consultancy.html`
- Careers — `careers.html`
- Contact — `contact.html`
- Farmer Corner — `farmer-corner.html`
- Franchise — `franchise.html`
- Gallery — `gallery.html`
- Government Schemes — `government-schemes.html`
- Membership — `membership.html`
- Products Details — `products-details.html`
- Services — `services.html`

## Technology and structure

- HTML, CSS, and vanilla JavaScript.
- No application framework, package manager, build step, or backend is required.
- Shared navigation and footer styling live in `css/common.css`; shared navigation behaviour lives in `js/main.js`.
- Page-specific styles and scripts remain alongside their respective HTML pages.
- Images and the shared brand mark are stored in the repository.

## Enquiry behaviour

Enquiry forms use `js/whatsapp-form.js` and the `window.BAMWhatsApp` helper to prepare a prefilled WhatsApp message for the business number configured in that file.

Submitting a connected form validates the fields and opens a WhatsApp draft. The visitor must review the message and press **Send** in WhatsApp. This is not a backend submission, does not store enquiries on a server, and does not send messages automatically.

For career enquiries, a selected resume is not uploaded through this static site. The visitor must attach the file manually in WhatsApp when sending the message.

## Run locally

Because this is a static site, no installation or build command is needed. Open `index.html` in a browser, or serve the repository root with any simple static HTTP server when testing local navigation and browser behaviour.

## Deploy with GitHub Pages

The site is designed to be hosted as a static GitHub Pages project from the repository root. In the repository's **Settings → Pages**, select the `main` branch and `/(root)` as the publishing source if that is not already configured.

After deployment, verify the published homepage and all internal page links. No generated `dist` directory is required.

## Important maintenance notes

- Keep local asset paths relative to the repository root so they work on the GitHub Pages project URL.
- Do not introduce a framework or build pipeline unless the hosting and deployment setup is deliberately updated.
- Test enquiry flows in a browser; static code checks cannot confirm the WhatsApp app handoff on every device.
