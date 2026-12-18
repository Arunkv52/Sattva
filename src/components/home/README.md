# Sattva Holistics — Premium homepage components

## Integration

Copy the seven TSX files into the same directory as your current
WelcomeSection.tsx and OfferingsSection.tsx (the relative asset imports assume
that folder is two levels below src).

1. Replace the existing WelcomeSection.tsx, OfferingsSection.tsx and About.tsx
   home components.
2. Use the revised FounderSection.tsx if you want the matching styling.
3. Add HomeHero.tsx, ConsultationSection.tsx and HomeSections.tsx.
4. Render <HomeSections /> inside your existing Home route instead of the
   existing hero/body sections. Keep the existing Header/Navbar and Footer;
   do not render those twice.
5. Ensure /classes and /about-us match your existing router paths.
6. Run npm run dev and npm run build.

## Images

All images are imported from existing source paths already used in the uploaded
components or previous founder component. The new hero defaults to the existing
yoga-studio.jpg. To use your original hero artwork, pass imageSrc and imageAlt to
HomeHero and import your own original hero asset in HomeSections.tsx.
The figure and card aspect ratios intentionally crop some images with object-cover;
adjust object-position or aspect ratios if required.

## Booking

The consultation URL is the one supplied in the earlier Sattva Holistics
HeroSection.tsx. It is used for consultation only, not payment. Confirm that it
is still the correct client booking link before publishing.

## Notes

The missing original hero, Navbar, Footer, complete app routes and image binaries
were not supplied in this request; those cannot be runtime-tested here.
The new hero is an optional replacement with an existing imported image.
The components use React, React Router and Tailwind CSS only.
