# Project media

Drop product demos here and reference them from `src/data/portfolio.ts` via the project's `media` field.

- Video: short muted loop of the product (mp4, ~10-20s, 1280x720, under ~5 MB). Add a poster image for the first frame.
  `media: { type: "video", src: "/media/projects/pledgy.mp4", poster: "/media/projects/pledgy.jpg" }`
- Image: a screenshot of the product.
  `media: { type: "image", src: "/media/projects/pledgy.png", alt: "Pledgy dashboard" }`

Projects without media show an animated "demo coming soon" placeholder.
