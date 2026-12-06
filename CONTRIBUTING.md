# Contributing

Thanks for helping! Small, focused pull requests are easiest to review.

## Getting started

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/AhmedNazem/3d-packs.git
cd 3d-packs
npm install
npm run dev
```

- Showcase: http://localhost:5173
- Examples: http://localhost:5173/examples/basic/ and http://localhost:5173/examples/gallery/

## Guidelines

- Open an issue before large changes or new icons so we can agree on the design.
- Build icons from code. Do not add models, textures, fonts or shader snippets unless their license is compatible with MIT and you name the source in the pull request.
- Do not recreate someone else's icon, logo or artwork.
- Accept every prop in `IconProps` and respect `prefers-reduced-motion`.
- Run `npm run lint && npm test && npm run build` before opening a pull request, and include a screenshot for visual changes.

## Good first issues

- `TeamCollaborationIcon` ignores `primaryColor` for its avatars, which are always dark grey.
- Icons 20 to 30 hard-code a white platform, so it does not follow the theme colors.
- `AICloudModelIcon` and `TaskChecklistIcon` are much larger than the other icons. Bring them to a consistent size.
- Add a `platform` prop that hides the round base.

Larger: 23 of the 30 icons render their own `ContactShadows`, which costs an extra render pass per icon. Make it optional.
