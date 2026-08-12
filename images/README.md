# Adding videos & photos

Three places in the site now accept real media instead of the placeholder art.
Nothing renders until you fill these in — every field below is optional.

## 1. Service cards + service pages — `src/data/services.ts`

Add a `media` field to any service. Two shapes:

```ts
// YouTube video — shows a click-to-play thumbnail on the card,
// and an inline embedded player on the service's own page.
media: {
  type: 'video',
  youtubeId: 'dQw4w9WgXcQ', // the id from youtube.com/watch?v=THIS_PART
  title: 'Client walkthrough',
}

// Photo
media: {
  type: 'image',
  src: '/images/services/strategic-advisory.jpg',
  alt: 'Strategy workshop with the founding team',
}
```

Drop image files in `public/images/services/`. Leave `media` unset and the
card keeps using the abstract SVG thumbnail.

## 2. Testimonial photos — `src/data/testimonials.ts`

Add `photo: '/images/testimonials/dana-whitfield.jpg'` to any testimonial.
Drop the file in `public/images/testimonials/`. Without a photo, the
initials avatar (as it looks today) is used.

## 3. "Trusted by" logos — `src/data/clients.ts`

Add `logo: '/images/logos/northbridge.png'` to any client. Drop the file
in `public/images/logos/`. Without a logo, the text wordmark (as it looks
today) is used. PNG/SVG with a transparent background works best — logos
render at a fixed height and are shown in grayscale, full color on hover.

## Notes

- Any path starting with `/` refers to a file in `public/` — `public/images/services/plan.jpg` is referenced as `/images/services/plan.jpg`.
- YouTube videos load lazily: only a thumbnail + play button ship on page load; the actual embed loads on click, so it doesn't slow down the page.
- File size: keep photos reasonably compressed (under ~300KB each) since they load directly with no optimization pipeline in this project.
