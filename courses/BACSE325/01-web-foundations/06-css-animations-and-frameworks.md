---
title: "CSS Animations and Frameworks"
summary: "Transitions, transforms, keyframe animations, media queries, Flexbox and Grid, Bootstrap and Tailwind."
---

# CSS Animations and Frameworks

## The idea

CSS can move and fade things without any JavaScript. There are two tools:

- A **transition** smooths a change from one state to another (for example on hover).
- An **animation** plays a sequence you describe with keyframes, with no trigger needed.

A **CSS framework** is a ready-made set of styles you use by adding class names.

## Transitions

```css
.btn {
  background: #1565c0;
  transition: background-color 0.3s ease, transform 0.2s;
}
.btn:hover { background: #0d47a1; transform: translateY(-2px); }
```

The shorthand is `property duration timing-function delay`.

| Timing function | Motion |
| --- | --- |
| `linear` | Constant speed |
| `ease` (default) | Slow, fast, slow |
| `ease-in` | Starts slowly |
| `ease-out` | Ends slowly |
| `cubic-bezier(x1, y1, x2, y2)` | Custom curve |

Properties such as `display` cannot be smoothly interpolated in the basic model, so fade with `opacity` instead.

## Transforms

`transform` changes how a box is drawn **without moving its neighbours**: `translate(x, y)`, `scale(n)`, `rotate(45deg)`, `skew(10deg)`.

## Keyframe animations

```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to   { opacity: 1; transform: translateY(0); }
}
.title { animation: fadeIn 1s ease-out; }
```

Percentages give more steps: `0% { } 50% { } 100% { }`.

| Animation property | Values |
| --- | --- |
| `animation-name` | Name of the `@keyframes` |
| `animation-duration` | `1s`, `300ms` |
| `animation-delay` | Wait before starting |
| `animation-iteration-count` | A number or `infinite` |
| `animation-direction` | `normal`, `reverse`, `alternate` |
| `animation-fill-mode` | `none`, `forwards` (keep final frame), `backwards`, `both` |

| | Transition | Animation |
| --- | --- | --- |
| Needs a state change | Yes (hover, class change) | No, can start on load |
| Steps | Start and end only | Any number of keyframes |
| Can loop | No | Yes |

```mermaid
stateDiagram-v2
  [*] --> Normal
  Normal --> Hovered: pointer enters (transition plays)
  Hovered --> Normal: pointer leaves (transition reverses)
```

Animating `transform` and `opacity` is the cheapest, because the browser can usually do it without recalculating layout. Respect users who ask for less motion:

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Responsive layout basics

**Media queries** apply rules only under a condition.

```css
.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
```

This is **mobile first**: one column by default, three from 768 px wide.

- **Flexbox** lays items in one dimension (a row or a column): `display: flex`, `justify-content`, `align-items`, `flex-wrap`.
- **Grid** lays items in two dimensions (rows and columns): `grid-template-columns`, `gap`.

## Worked example: animated recipe card (Lab 2, part 3)

```html
<!-- animated.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Animated card</title>
  <style>
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .card { width: 280px; margin: 2rem auto; font-family: sans-serif; }
    .title { animation: fadeIn 1.5s ease-in both; }
    .photo { overflow: hidden; border-radius: 8px; }
    .photo img { display: block; width: 100%; transition: transform 0.4s ease; }
    .photo:hover img { transform: scale(1.1); }
    .btn { border: 0; padding: 8px 16px; color: white; background: #2e7d32;
           transition: background-color 0.3s; }
    .btn:hover, .btn:focus-visible { background: #e65100; }
  </style>
</head>
<body>
  <div class="card">
    <h2 class="title">Mint Lemonade</h2>
    <div class="photo"><img src="lemonade.jpg" alt="Glass of lemonade"></div>
    <p><button class="btn">Save</button></p>
  </div>
</body>
</html>
```

**What appears:** the title fades in over 1.5 s. Hovering the picture zooms it by 10% while `overflow: hidden` keeps it inside its rounded frame. Hovering or keyboard-focusing the button shades it smoothly from green to orange.

## CSS frameworks (Lab 2, part 4)

| | Bootstrap 5 | Tailwind CSS 4 |
| --- | --- | --- |
| Style | Ready-made **components** (`card`, `btn`, `navbar`) | **Utility** classes (`p-4`, `rounded-lg`, `text-xl`) |
| Look by default | Recognisable Bootstrap design | No design of its own |
| Grid | 12-column `row` and `col-md-4` | `grid grid-cols-1 md:grid-cols-3` |
| Setup | Link a CSS file | Build step (or a browser script for demos) |
| Custom look | Override variables or CSS | Compose utilities |

### The same card in Bootstrap

```html
<!-- bootstrap-card.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <title>Bootstrap card</title>
</head>
<body class="bg-light">
  <div class="container py-4">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-8 col-md-5 col-lg-4">
        <div class="card shadow-sm">
          <img src="lemonade.jpg" class="card-img-top" alt="Glass of lemonade">
          <div class="card-body">
            <h2 class="card-title h4">Mint Lemonade</h2>
            <p class="card-text text-muted">10 minutes · serves 2</p>
            <button class="btn btn-success">Save recipe</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
```

**What appears:** a shadowed card with image, title, grey text and a green button. It is full width on phones and narrows to 8, 5 then 4 of 12 columns as the screen widens. Compared with hand-written CSS you get spacing, hover states and responsiveness for free, but the look is generic.

### The same card body in Tailwind (development demo)

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<div class="mx-auto mt-8 max-w-xs rounded-xl bg-white p-4 shadow">
  <h2 class="text-2xl font-bold text-green-800">Mint Lemonade</h2>
  <button class="mt-3 rounded bg-green-700 px-4 py-2 text-white transition-colors hover:bg-orange-700">
    Save recipe
  </button>
</div>
```

Tailwind's browser script is meant for development only. Tailwind also resets default styles, so a bare `h2` looks like plain text until you add classes.

## Common mistakes

**1. Putting `transition` only on `:hover`.** It animates in but snaps back.

```css
/* wrong */
.btn:hover { background: red; transition: background 0.3s; }
/* right */
.btn { transition: background 0.3s; }
.btn:hover { background: red; }
```

**2. Expecting the element to stay at the last keyframe.** Add `animation-fill-mode: forwards`.

**3. Mismatched names** between `@keyframes fadeIn` and `animation: fadein`. Names are case-sensitive.

**4. Loading your CSS before the framework.** Later rules win at equal specificity, so link your file **after** Bootstrap.

**5. Animating `width`, `top` or `left`.** These force layout on every frame; prefer `transform`.

## Exam notes

Memorise: `@keyframes` syntax; transition versus animation; `transform` functions; Flexbox is one-dimensional, Grid two-dimensional; Bootstrap has 12 columns.

**Likely questions**

1. *Transition versus animation?* A transition needs a change of state and has two ends; an animation runs keyframes by itself and can loop.
2. *How do you make a fade-in on page load?* Define `@keyframes` from `opacity: 0` to `1` and apply `animation`.
3. *What is a media query?* A rule block applied only when the device meets a condition such as minimum width.
4. *Component framework versus utility framework?* Bootstrap ships finished components; Tailwind ships small single-purpose classes.
5. *Give one drawback of frameworks.* Extra CSS, a generic look, and learning their class names.
