# Sattva Holistics — Premium About page

Copy these five TSX files into the same folder as the original
Aboutsattva, Founder, HouseCards and Whychooseus components.

- Aboutsattva.tsx: main introduction and wellness philosophy.
- Founder.tsx: the founder story and existing portrait. Removed the
  redundant About-page link which previously led to the current page.
- HouseCards.tsx: optional section describing the three guiding themes
  of the practice. Replaces the duplicated class-card section and
  makes all text visible without hover.
- Whychooseus.tsx: closing call to action for classes or consultation.
- AboutSections.tsx: combines the components in their recommended order.

Render <AboutSections /> inside your existing About route, using the
same Navbar and Footer as before. Do not add a second Navbar or Footer.

If you prefer a shorter page, remove the HouseCards import and component
call from AboutSections.tsx. The rest of the page remains complete.

All images use the paths supplied in the original uploaded files; no
new assets or packages are required. Check photo cropping on mobile and
desktop. The first section provides the page h1; if your existing About
route already has a separate h1, replace it with this first section or
adjust its heading level as appropriate.

The final consultation button uses the previously supplied Google Calendar
consultation URL. Confirm it is still the correct destination, and verify
that the /classes route matches your router.

Run npm run dev and npm run build within the existing project.
The full app and image binaries were not provided, so static source
validation is not a substitute for compilation and visual testing.
