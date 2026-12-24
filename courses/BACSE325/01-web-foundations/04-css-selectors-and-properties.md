---
title: "CSS Selectors and Properties"
summary: "Ways to add CSS, selector types, the cascade, specificity, inheritance, units and common properties."
---

# CSS Selectors and Properties

## The idea

CSS (Cascading Style Sheets) says **how HTML elements should look**. Each rule picks some elements (the *selector*) and gives them settings (*declarations*).

```css
h1 {
  color: navy;      /* property: value */
  font-size: 2rem;
}
```

**Definition.** A CSS rule is a selector followed by a block of `property: value` declarations.

## Three ways to add CSS

| Way | Syntax | Scope | When to use |
| --- | --- | --- | --- |
| Inline | `<p style="color: red">` | One element | Rare one-off or value set by script |
| Internal | `<style>` in the head | One page | Small demos |
| External | `<link rel="stylesheet" href="styles.css">` | Many pages, cached | The normal choice |

## Selectors

| Selector | Example | Matches |
| --- | --- | --- |
| Universal | `*` | Every element |
| Type (element) | `p` | All paragraphs |
| Class | `.note` | Elements with `class="note"` |
| ID | `#title` | The element with `id="title"` |
| Grouping | `h1, h2` | Either |
| Compound | `p.note` | `p` elements that also have class `note` |
| Descendant | `nav a` | `a` anywhere inside `nav` |
| Child | `ul > li` | `li` that is a direct child of `ul` |
| Adjacent sibling | `h2 + p` | The `p` immediately after an `h2` |
| General sibling | `h2 ~ p` | Every later sibling `p` |
| Attribute | `input[type="email"]` | Email inputs |
| Pseudo-class | `a:hover`, `li:first-child`, `li:nth-child(2n)`, `input:focus` | A state or position |
| Pseudo-element | `p::first-line`, `.req::after` | A part of an element, or generated content |

## The cascade and specificity

When two rules set the same property on the same element, the browser decides in this order (simplified):

```mermaid
flowchart TD
  A["Two declarations clash"] --> B{"Is exactly one marked !important?"}
  B -->|yes| W1["The !important one wins"]
  B -->|no| C{"Is one inline and the other not?"}
  C -->|yes| W2["Inline wins"]
  C -->|no| D{"Different specificity?"}
  D -->|yes| W3["Higher specificity wins"]
  D -->|no| W4["The one written later wins"]
```

(The full cascade also considers where the rule came from, such as browser defaults versus your style sheet, and cascade layers.)

**Specificity** is compared as three counts `(ids, classes, types)`, left to right:

- `ids`: number of `#id` selectors
- `classes`: classes, attribute selectors and pseudo-classes
- `types`: element names and pseudo-elements

| Selector | Specificity |
| --- | --- |
| `p` | (0,0,1) |
| `.note` | (0,1,0) |
| `p.note` | (0,1,1) |
| `nav ul li a:hover` | (0,1,4) |
| `#main` | (1,0,0) |
| `#main .note p` | (1,1,1) |
| `*` | (0,0,0) |

It is **not** a decimal number: eleven classes never beat one id. `:not()`, `:is()` and `:has()` count as their most specific argument; `:where()` counts as zero.

## Inheritance

Text properties (`color`, `font-family`, `font-size`, `line-height`, `text-align`) pass from parent to child. Box properties (`margin`, `padding`, `border`, `width`, `background`) do not. The keyword `inherit` forces inheritance.

## Common properties and units

| Group | Properties |
| --- | --- |
| Text | `color`, `font-family`, `font-size`, `font-weight`, `text-align`, `line-height`, `text-decoration` |
| Box | `width`, `height`, `margin`, `padding`, `border`, `border-radius`, `box-shadow` |
| Background | `background-color`, `background-image`, `background-size` |
| Layout | `display`, `position`, `flex`, `grid-template-columns`, `gap`, `z-index` |

| Unit | Relative to |
| --- | --- |
| `px` | A CSS pixel (absolute) |
| `%` | Usually the parent's size |
| `em` | Font size of the element itself (for `font-size`, the parent's) |
| `rem` | Font size of the root `html` element (16 px by default) |
| `vw`, `vh` | 1% of viewport width or height |

`position` values: `static` (default), `relative` (offset from own place), `absolute` (against nearest positioned ancestor), `fixed` (against the viewport), `sticky` (relative until a scroll threshold, then stuck).

## Worked example: recipe card styling (Lab 2, part 1)

```html
<!-- recipe.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Recipe card</title>
  <link rel="stylesheet" href="recipe.css">
</head>
<body>
  <article id="recipe" class="card">
    <img src="lemonade.jpg" alt="Glass of lemonade with mint">
    <h2 class="title">Mint Lemonade</h2>
    <p class="meta">10 minutes · serves 2</p>
    <h3>Ingredients</h3>
    <ul>
      <li>2 lemons</li>
      <li>8 mint leaves</li>
      <li>2 spoons sugar</li>
    </ul>
    <button class="btn">Save recipe</button>
  </article>
</body>
</html>
```

```css
/* recipe.css */
body { font-family: system-ui, sans-serif; color: #222; background: #f4f4f4; }
img { max-width: 100%; }
.card { max-width: 320px; margin: 2rem auto; padding: 1rem; background: white; }
#recipe { border-radius: 12px; }
.card h2.title { color: #2e7d32; font-size: 1.6rem; margin-bottom: 0; }
.meta { color: #666; font-size: 0.9rem; }
li:nth-child(odd) { background: #f1f8e9; }
.btn { background: #2e7d32; color: white; border: 0; padding: 0.5rem 1rem; }
```

**What appears:** a white rounded card centred on a light grey page, the image fitting inside it, a green title, small grey timing text, three ingredients with the first and third shaded pale green, and a green button.

### Second example: predicting the winner

```html
<p id="x" class="y" style="color: orange">Which colour?</p>
```

```css
p { color: black; }
.y { color: blue; }
#x { color: red; }
p.y { color: green; }
```

The text is **orange** because inline style beats all selectors. Remove the inline style and it is **red** (id). Remove the `#x` rule and it is **green**, since `p.y` (0,1,1) beats `.y` (0,1,0).

## Common mistakes

**1. Missing semicolon.**

```css
/* wrong: both declarations are dropped as one invalid value */
p { color: red font-size: 20px; }
/* right */
p { color: red; font-size: 20px; }
```

**2. Confusing `.a .b` and `.a.b`.** With a space it means a `.b` inside a `.a`; without a space, one element with both classes.

**3. Forgetting the unit.** `width: 200` is invalid and ignored; write `200px`. Zero and unitless `line-height` are fine without a unit.

**4. Fixing clashes with `!important`.** It makes the next override harder. Lower the specificity of the earlier rule or write a more specific selector.

**5. Space before a pseudo-class.** `a :hover` means any hovered descendant of `a`; you want `a:hover`.

## Exam notes

Memorise: the selector table; specificity order (inline, id, class/attribute/pseudo-class, type); `em` versus `rem`; the five `position` values.

**Likely questions**

1. *What does "cascading" mean?* Several rules can apply to one element; conflicts are resolved by importance, specificity and order.
2. *Specificity of `#a ul li.b`?* (1,1,2).
3. *`display: none` versus `visibility: hidden`?* The first removes the element from layout; the second hides it but keeps its space.
4. *Difference between `em` and `rem`?* `em` follows the element's font size; `rem` follows the root's.
5. *Pseudo-class versus pseudo-element?* A pseudo-class selects a state (`:hover`); a pseudo-element selects a part (`::before`).
6. *Why prefer external CSS?* Reuse, caching and separation of content from presentation.
