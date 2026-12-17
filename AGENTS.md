## Project rules

- QR content rules, rendering and export live in `src/lib/qr.ts` and run only in the browser; no backend. Why: the product promise is that visitor data never leaves the device.
- Load the `qrcode` package with a dynamic `import()` inside `buildQrSvg`, never statically. Why: its Node build must stay out of the server render.
- The QR is rendered as our own SVG from the module matrix; PNG is produced from that SVG at generation time so download clicks are synchronous. Why: one source for preview, SVG and PNG, and Safari drops downloads after an await.
- Shared header and footer are `src/components/site-header.tsx` and `site-footer.tsx`, used by each route. Section links use `<Link to="/" hash="...">` so they work from the legal pages too.
