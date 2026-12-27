# Above/Above

A studio website for Above/Above, focused on websites for cleaning, pressure-washing and other local service businesses.

## What the site demonstrates

- A distinct visual identity and responsive editorial layout.
- A 3D hero sculpture rendered with Three.js, with a CSS fallback if WebGL or the CDN is unavailable.
- A sample exterior-cleaning website that switches its copy and service list between pressure washing and cleaning.
- Practical thinking about service areas, trust signals, quote paths and mobile use.
- Scroll reveals, subtle motion, a compact mobile menu and reduced-motion support.

The Brightside example is marked as a design concept. Its business name and setting are illustrative, not a client, endorsement or measured result.

## Run it

Serve the repository root with any static web server and open `index.html`. The Three.js module loads from jsDelivr, so the 3D canvas needs an internet connection; the page has a CSS artwork fallback. No build step is required.

## Publish with GitHub Pages

In the repository settings, open **Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub will show the published address in the Pages section.

## Before sharing with prospects

- Set the email recipient in the `mailto:` link on the contact button.
- Replace the illustrative business name and service area if turning the concept into a real client project.
- Add real project photos and client results when available.
- Connect a lead form if you want visitors to submit details directly on the site.

## Technical references

- [Three.js installation and CDN guidance](https://threejs.org/manual/pages/installation.html)
- [Three.js WebGLRenderer documentation](https://threejs.org/docs/pages/WebGLRenderer)
- [MDN: supporting reduced motion preferences](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility)
