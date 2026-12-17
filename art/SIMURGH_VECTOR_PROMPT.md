# پرامپت سیمرغ وکتوری با بال‌های متحرک (برای ChatGPT)

کل متن زیر خط را در یک گفتگوی تازه‌ی ChatGPT بچسبانید. جوابش یک فایل `Simurgh.tsx` است؛ همان را بفرستید. انیمیشن باز شدن بال‌ها و بال‌زدن را خودم روی همین قطعه‌ها می‌سازم.

---

You are an expert vector illustrator (Persian miniature painting, Safavid / Timurid style) and a React/TypeScript developer. Create a fully coloured, filled VECTOR illustration of the Simurgh, the mythical bird of Ferdowsi's Shahnameh, built as a RIGGED SVG so its wings can be animated opening and flapping naturally. NOT line art: real filled shapes with shading.

## Look
- A majestic, beautiful bird of Persian miniature art: long graceful neck, small elegant head turned in 3/4 view with a curved beak, a visible eye, and a flowing crest of three or more flame-like plumes; a long, sweeping tail of 5–7 ribbon-like plumes that curl at the ends like Persian cloud-scrolls, each with a peacock "eye".
- Wings large and bird-like (like an eagle or a phoenix, never like a butterfly): clearly separate primary feathers at the tips, secondaries, and rows of small covert feathers near the shoulder.
- Fills, not outlines: each feather is a filled shape with a subtle gradient. Fine darker edge lines are fine, but the image must read as a coloured painting.
- Palette (stick to it): gold `#c6a15b`, light gold `#e3c588`, deep gold `#a8803c`, burgundy `#651d2a`, deep burgundy `#3f121a`, ivory `#e8dcc1`, and a touch of turquoise `#2f7f7a` (traditional in Persian painting) for the tail eyes and crest. Background of the page is near-black `#14110f`, so the bird must glow against it.
- No text, no background, no frame, no ground.

## Rig: this is the most important part
The page will animate the wings with GSAP (rotation around joints). Build the bird as nested groups exactly like this, every group with the given `id` and a `data-pivot="x y"` attribute giving the joint it rotates around (in the same coordinate system):

```
<g id="sim-root">
  <g id="sim-tail" data-pivot="0 70">            all tail plumes (each plume its own <g class="sim-plume" data-pivot="...">)
  <g id="sim-wing-back" data-pivot="-30 -20">    the FAR wing (left on screen), drawn behind the body
    <g id="sim-wing-back-arm" data-pivot="-30 -20">       shoulder + coverts
      <g id="sim-wing-back-hand" data-pivot="-150 -60">   wrist joint: primaries and secondaries
        <g class="sim-feather" data-pivot="...">  one group per primary feather, pivot at its quill base (6–9 of them)
  <g id="sim-body" data-pivot="0 0">             body, breast feathers
  <g id="sim-neck" data-pivot="20 -40">          neck
    <g id="sim-head" data-pivot="90 -150">       head, beak, eye, crest
  <g id="sim-wing-front" data-pivot="30 -20">    the NEAR wing (right on screen), drawn in front of the body
    <g id="sim-wing-front-arm" data-pivot="30 -20">
      <g id="sim-wing-front-hand" data-pivot="150 -60">
        <g class="sim-feather" data-pivot="..."> (6–9)
```

- Draw the wings in their FULLY OPEN pose (spread wide and raised). The animation will start them folded by rotating the groups around their pivots, so each feather must stay attached at its quill base and look right when rotated 20–60°.
- The pivot numbers above are a guide; adjust them so they sit exactly on the joints you draw, and make sure the group's shapes really grow out of that point.
- Wings must overlap the body naturally when folded (that's why the far wing is behind and the near wing in front).

## Hard technical contract
1. ONE file, `Simurgh.tsx`, TypeScript + React, no imports, no libraries.
2. `export function Simurgh({ className = "" }: { className?: string })` returning a single `<g>` (NOT an `<svg>`). It is placed inside an existing `<svg viewBox="0 0 1200 800">` with `transform="translate(600 360) scale(0.72)"`.
3. Origin (0,0) = between the shoulders. With wings open, the whole bird fits in x from -330 to 330 and y from -280 to 300.
4. You may put gradients inside a `<defs>` at the top of the returned `<g>`; give every gradient id a `sim-` prefix so it cannot clash with the page.
5. No filters heavier than one soft glow (`feGaussianBlur`), no `<image>`, no external fonts, no Math.random. Coordinates rounded to 1 decimal. Keep the file under about 60 KB.
6. Use camelCase React SVG attributes (`strokeWidth`, `stopColor`, `fillOpacity`...), and `className`, not `class`.

First describe the bird and the rig in a few lines, then give the complete `Simurgh.tsx` in one code block. If you can, also render a PNG preview of the bird with wings open.
