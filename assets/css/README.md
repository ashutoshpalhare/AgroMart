# AgroMart CSS architecture

The site remains a static HTML/CSS/vanilla-JS project. No build step or framework is required.

## Stylesheet loading order

Each page loads styles in this order:

1. `style.css` (inner pages only): legacy shared foundation still used by existing page layouts.
2. Its page stylesheet (for example, `services.css`): page-specific layout and component rules.
3. `shared-shell.css`: common header, navigation drawer and footer.
4. `design-system.css`: shared design tokens, typography, responsive polish and cross-page component overrides.

The homepage loads `index.css`, then `shared-shell.css`, then `design-system.css`.

## Design tokens

Edit `:root` in `design-system.css` to change the shared palette, radii, shadows and content width. The visual identity uses forest green, harvest gold and ivory, with DM Sans for body copy and Playfair Display for headings.

## Shared shell

`assets/js/shared-shell.js` enhances the common drawer and builds a compact desktop navigation from the same destination links. The drawer remains available at every viewport width.

## Safe maintenance

Do not delete page CSS files until their selectors have been mapped to the page markup and checked in a browser. The existing page styles contain functional layout rules, so the current work centralizes the design layer first rather than performing a risky blind CSS purge. Consolidate repeated selectors in later, page-by-page passes.

## Hosting

All paths are relative and compatible with GitHub Pages. There is no Tailwind Play CDN, package manager, bundler or server dependency.
