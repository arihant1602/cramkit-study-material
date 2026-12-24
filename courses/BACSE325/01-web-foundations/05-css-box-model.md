---
title: "CSS Box Model"
summary: "Content, padding, border and margin, box-sizing, size calculations and margin collapsing."
---

# CSS Box Model

## The idea

The browser treats **every element as a rectangular box**. The box has four layers, from inside to outside: the content, space around the content (padding), an edge (border) and space separating it from neighbours (margin).

![The four layers of the CSS box model with sample sizes](box-model.svg)

| Layer | What it is | Background shows? | Can be negative? |
| --- | --- | --- | --- |
| Content | Text, image or child elements | Yes | No |
| Padding | Gap between content and border | Yes | No |
| Border | The edge (width, style, colour) | Border colour; background also paints under it | No |
| Margin | Gap outside the border | No, transparent | Yes |

## Shorthand

Values go **clockwise from the top**.

| Declaration | Top | Right | Bottom | Left |
| --- | --- | --- | --- | --- |
| `margin: 10px` | 10 | 10 | 10 | 10 |
| `margin: 10px 20px` | 10 | 20 | 10 | 20 |
| `margin: 10px 20px 30px` | 10 | 20 | 30 | 20 |
| `margin: 10px 20px 30px 40px` | 10 | 20 | 30 | 40 |

`border: 2px solid black` sets width, style and colour. The style is required: without it no border is drawn.

## `box-sizing`

This property decides what `width` and `height` measure.

| `box-sizing` | `width` includes | Visible box width |
| --- | --- | --- |
| `content-box` (default) | Content only | width + 2 × padding + 2 × border |
| `border-box` | Content + padding + border | exactly `width` |

Margin is never included in `width`.

```mermaid
flowchart LR
  A["width: 300px; padding: 20px; border: 10px"] --> B{"box-sizing"}
  B -->|content-box| C["content 300, box 360"]
  B -->|border-box| D["box 300, content 240"]
```

Many projects start with:

```css
*, *::before, *::after { box-sizing: border-box; }
```

## Worked numerical example

Given:

```css
.box { width: 200px; height: 100px; padding: 15px 25px; border: 5px solid; margin: 20px; }
```

**With `content-box`:**

- Visible width = 200 + 25×2 + 5×2 = **260 px**
- Visible height = 100 + 15×2 + 5×2 = **140 px**
- Space occupied in width = 260 + 20×2 = **300 px**
- Space occupied in height = 140 + 20×2 = **180 px**

**With `border-box`:**

- Visible width = **200 px**; content width = 200 − 50 − 10 = **140 px**
- Visible height = **100 px**; content height = 100 − 30 − 10 = **60 px**
- Space occupied = **240 px × 140 px**

## Margin collapsing

Vertical margins of block elements in normal flow can merge into one. The result is the **larger** of the two, not the sum.

- Two siblings: `margin-bottom: 30px` followed by `margin-top: 20px` gives a **30 px** gap.
- A parent with no border, padding or content before its first child: the child's top margin can "leak" outside the parent.
- If one margin is negative, the result is positive plus negative (30 and −10 give 20).

Collapsing does **not** happen horizontally, between flex or grid items, or for floated and absolutely positioned boxes.

## Centring and inline elements

- A block element with a set width is centred horizontally with `margin: 0 auto`.
- On **inline** elements (`span`, `a`), `width` and `height` are ignored and vertical margins have no effect; vertical padding is painted but does not push lines apart. Use `display: inline-block` to get full box behaviour in a line.

## Complete example: recipe sections (Lab 2, part 2)

```html
<!-- sections.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Box model on a recipe</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: sans-serif; }
    .card { width: 360px; margin: 24px auto; }
    section {
      padding: 16px;
      border: 4px solid #2e7d32;
      margin-bottom: 20px;
      background: #e8f5e9;
    }
    section + section { margin-top: 12px; }
    h3 { margin: 0 0 8px; }
  </style>
</head>
<body>
  <div class="card">
    <section>
      <h3>Ingredients</h3>
      <p>2 lemons, mint, sugar</p>
    </section>
    <section>
      <h3>Method</h3>
      <p>Squeeze, muddle, add cold water.</p>
    </section>
  </div>
</body>
</html>
```

**What appears:** two pale green panels, each 360 px wide including its dark green border, centred in the window, with a **20 px** gap between them (20 and 12 collapse to 20). The content width of each is 360 − 32 − 8 = 320 px.

Open the browser developer tools, select a panel, and the **Computed** tab draws this box with each measurement.

## Common mistakes

**1. Overflow from `width: 100%` plus padding.**

```css
/* wrong: wider than the parent by 40px plus borders */
.input { width: 100%; padding: 0 20px; border: 1px solid; }
/* right */
.input { width: 100%; padding: 0 20px; border: 1px solid; box-sizing: border-box; }
```

**2. Expecting margins to add.** Between stacked paragraphs, 20 px and 20 px give 20 px, not 40 px.

**3. Using margin where padding is wanted.** To enlarge a button's clickable and coloured area use `padding`; `margin` only pushes neighbours away.

**4. Setting a fixed `height` on text boxes.** Longer text spills out. Prefer `min-height`.

**5. Border without style.** `border-width: 2px` alone shows nothing because `border-style` defaults to `none`.

## Exam notes

Memorise: the order content → padding → border → margin; both width formulas; shorthand order (top, right, bottom, left); margin collapsing takes the larger value.

**Likely questions**

1. *Explain the box model.* Every element is a box of content surrounded by padding, border and margin.
2. *Total width for width 100, padding 10, border 5, margin 5 (`content-box`)?* Visible 130 px; occupied 140 px.
3. *What does `box-sizing: border-box` do?* Makes `width` and `height` include padding and border.
4. *Padding versus margin?* Padding is inside the border and shows the background; margin is outside and transparent.
5. *What is margin collapsing?* Adjacent vertical block margins merge into the larger one.
