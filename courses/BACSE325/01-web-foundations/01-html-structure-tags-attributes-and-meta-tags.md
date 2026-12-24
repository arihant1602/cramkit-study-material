---
title: "HTML Structure, Tags, Attributes and Meta Tags"
summary: "How an HTML document is built from elements and attributes, and what the head and meta tags do."
---

# HTML Structure, Tags, Attributes and Meta Tags

## The idea

HTML (HyperText Markup Language) describes **what each piece of a page is**: this is a heading, this is a paragraph, this is a link. It does not say how things look (that is CSS) or how they behave (that is JavaScript). The browser reads the HTML text and builds a tree of objects from it, called the **DOM** (Document Object Model).

**Definition.** HTML is a markup language in which content is annotated with **elements**. The current standard is the *HTML Living Standard* maintained by WHATWG; "HTML5" is the common name for this modern HTML.

## Tags, elements and attributes

```html
<a href="https://vit.ac.in" title="University site">VIT</a>
```

| Part | In the example | Meaning |
| --- | --- | --- |
| Opening tag | `<a href="https://vit.ac.in">` | Starts the element |
| Attribute name | `href` | Which setting is being given |
| Attribute value | `https://vit.ac.in` | The value of the setting |
| Content | `VIT` | What the element wraps |
| Closing tag | `</a>` | Ends the element |
| Element | the whole line | Tag pair plus content |

**Void elements** have no content and no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`, `<source>`. A trailing slash (`<br />`) is allowed in HTML and ignored, but it is *required* in JSX.

### Global attributes

These work on every element.

| Attribute | Purpose |
| --- | --- |
| `id` | Unique name in the page; used by CSS (`#name`), JavaScript and `#` links |
| `class` | Space-separated group names; many elements can share one |
| `lang` | Language of the content, for example `en` or `hi`; used by screen readers and translators |
| `title` | Extra text shown as a tooltip |
| `style` | Inline CSS |
| `hidden` | Element is not shown |
| `data-*` | Your own data, for example `data-roll="23BCE0001"` |
| `tabindex` | Controls keyboard focus order |

**Boolean attributes** such as `required`, `disabled` and `checked` are true simply by being present. `disabled="false"` still disables the control.

### Block and inline behaviour

| Block-level by default | Inline by default |
| --- | --- |
| Starts on a new line, takes the full width available | Flows inside a line, only as wide as its content |
| `div`, `p`, `h1` to `h6`, `ul`, `table`, `form`, `section` | `span`, `a`, `strong`, `em`, `img`, `label`, `input` |

## Document structure

Every page has the same skeleton.

```mermaid
flowchart TD
  D["DOCTYPE declaration"] --> H["html (lang='en')"]
  H --> HEAD["head: information about the page"]
  H --> BODY["body: what the user sees"]
  HEAD --> M["meta charset, viewport, description"]
  HEAD --> T["title"]
  HEAD --> L["link to CSS"]
  BODY --> HDR["header"]
  BODY --> MAIN["main"]
  BODY --> FTR["footer"]
  MAIN --> SEC["section"]
  SEC --> H1["h1"]
  SEC --> P["p"]
```

- `<!DOCTYPE html>` tells the browser to use **standards mode**. Without it the browser falls back to *quirks mode*, where layout rules differ.
- `<head>` holds metadata; nothing in it is drawn on the page.
- `<body>` holds the visible content.

### Semantic elements

A *semantic* element says what its content means: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `figcaption`. A `div` or `span` has no meaning and is only a container. Semantic elements help screen readers, search engines and the next developer.

## Meta tags

**Definition.** A `<meta>` element supplies data *about* the document that other elements in the head cannot express.

| Meta tag | Effect |
| --- | --- |
| `<meta charset="utf-8">` | Character encoding. Put it first in the head; it must appear within the first 1024 bytes |
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | Makes the layout width equal the device width, so responsive CSS works on phones |
| `<meta name="description" content="Notes for CSE students">` | Short summary that search engines may show |
| `<meta name="author" content="Asha">` | Author name |
| `<meta name="robots" content="noindex">` | Asks search engines not to list the page |
| `<meta http-equiv="refresh" content="5;url=next.html">` | Redirects after 5 seconds (avoid; bad for accessibility) |
| `<meta property="og:title" content="My page">` | Open Graph data used for link previews |

Without the viewport tag a mobile browser pretends to be about 980 px wide and then shrinks the page, so text becomes tiny.

## Worked example: a profile page skeleton (Lab 1, part 1)

```html
<!-- profile.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Personal profile of Asha, a CSE student">
  <title>Asha | Profile</title>
</head>
<body>
  <header>
    <h1 id="top" class="name" title="Full name">Asha Raman</h1>
    <nav>
      <a href="#about">About</a> |
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="about">
      <h2>About me</h2>
      <p>I study <strong>Computer Science</strong> and like <em>web development</em>.</p>
      <p lang="hi">नमस्ते!</p>
    </section>
  </main>

  <footer id="contact">
    <p>
      <a href="mailto:asha@example.com">Email me</a> ·
      <a href="https://github.com" target="_blank" rel="noopener">GitHub</a>
    </p>
    <a href="#top">Back to top</a>
  </footer>
</body>
</html>
```

**What appears on screen:** the browser tab reads "Asha | Profile". The page shows a large bold heading "Asha Raman" (hovering shows the tooltip "Full name"), two underlined navigation links, an "About me" subheading, a paragraph with "Computer Science" in bold and "web development" in italics, the Hindi greeting, then the footer links. Clicking "Contact" scrolls to the element with `id="contact"`.

### Second example: hyperlinks

| `href` value | Where it goes |
| --- | --- |
| `https://example.com/a` | Absolute URL |
| `about.html` | File in the same folder |
| `../index.html` | File one folder up |
| `/images/a.png` | From the site root |
| `#skills` | Element with that `id` on this page |
| `mailto:a@b.com`, `tel:+911234567890` | Mail app, phone dialler |

`target="_blank"` opens a new tab. Add `rel="noopener"` so the new page cannot control the opener through `window.opener` (modern browsers imply it, older ones do not).

## Common mistakes

**1. Wrong nesting.** Elements must close in reverse order of opening.

```html
<p><strong>Hello</p></strong>
<p><strong>Hello</strong></p>
```

The first line is wrong; the second is correct. The browser silently "repairs" bad markup, often not the way you meant.

**2. Duplicate ids.** Using `id="card"` on three boxes breaks `getElementById`, which returns only the first. Use `class="card"`.

**3. Using headings for size.** Choose `h1` to `h6` by the document outline and use CSS to change the size.

**4. Putting visible content in the head.** Text placed in `<head>` gets moved into the body by the parser.

**5. Unquoted values with spaces.** `class=big red` gives `class="big"` plus a stray attribute `red`. Write `class="big red"`.

## Exam notes

Memorise: the skeleton (`DOCTYPE`, `html lang`, `head`, `meta charset`, `meta viewport`, `title`, `body`); the difference between tag, element and attribute; `id` versus `class`; common void elements; block versus inline.

**Likely questions**

1. *What is the role of `<!DOCTYPE html>`?* It selects standards mode so the browser lays the page out according to the current specifications.
2. *Why is the viewport meta tag needed?* It sets the layout width to the device width, which makes responsive design work on mobiles.
3. *Differentiate `id` and `class`.* `id` is unique in a document and has higher CSS specificity; `class` can be reused and an element can have several.
4. *What is a void element? Give three.* An element that cannot have content or a closing tag: `br`, `img`, `input`.
5. *Why use semantic elements?* They convey meaning to assistive technology, search engines and developers, unlike `div`.
6. *Is HTML a programming language?* No. It is a markup language: it has no variables, conditions or loops.
