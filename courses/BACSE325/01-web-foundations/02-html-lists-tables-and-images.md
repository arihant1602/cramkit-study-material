---
title: "HTML Lists, Tables and Images"
summary: "Unordered, ordered and definition lists, table structure with spanning cells, and images, figures and media."
---

# HTML Lists, Tables and Images

## Lists

A list groups related items. HTML has three kinds.

| List | Elements | Use it for | Default marker |
| --- | --- | --- | --- |
| Unordered | `ul`, `li` | Items where order does not matter (hobbies) | Bullet |
| Ordered | `ol`, `li` | Steps or rankings (goals) | 1, 2, 3 |
| Description (definition) | `dl`, `dt`, `dd` | Term and meaning pairs (glossary) | None; `dd` is indented |

`ol` accepts `type` (`1`, `A`, `a`, `I`, `i`), `start` (first number) and `reversed`.

```html
<ul>
  <li>Chess</li>
  <li>Music
    <ul>
      <li>Guitar</li>
    </ul>
  </li>
</ul>

<ol type="A" start="3">
  <li>Finish the FAT</li>
  <li>Get an internship</li>
</ol>

<dl>
  <dt>API</dt>
  <dd>A contract that lets programs talk to each other.</dd>
  <dt>DOM</dt>
  <dd>The tree of objects the browser builds from HTML.</dd>
</dl>
```

**What appears:** a bulleted list with "Guitar" indented under "Music" with a different (hollow) bullet; a list lettered **C** and **D**; two bold-free terms, each followed by an indented explanation.

A nested list goes **inside an `li`**, not directly inside the outer `ul`.

## Tables

A table shows data that has rows and columns. Do not use tables to lay out a page; use CSS Flexbox or Grid for that.

```mermaid
flowchart TD
  T["table"] --> C["caption"]
  T --> H["thead"]
  T --> B["tbody"]
  T --> F["tfoot"]
  H --> HR["tr"]
  HR --> TH["th: header cell"]
  B --> BR["tr"]
  BR --> RH["th scope='row'"]
  BR --> TD["td: data cell"]
  F --> FR["tr"]
```

| Element or attribute | Meaning |
| --- | --- |
| `caption` | Title of the table, first child of `table` |
| `thead`, `tbody`, `tfoot` | Header, body and footer row groups |
| `tr` | Table row |
| `th` | Header cell (bold and centred by default) |
| `td` | Data cell |
| `colspan="n"` | Cell stretches across n columns |
| `rowspan="n"` | Cell stretches down n rows |
| `scope="col"` or `scope="row"` | Tells screen readers what a header labels |

The old `border`, `cellpadding` and `cellspacing` attributes are obsolete; style with CSS.

### Worked example: educational details (Lab 1, part 2)

```html
<!-- education.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Education</title>
  <style>
    table { border-collapse: collapse; }
    th, td { border: 1px solid #444; padding: 6px 12px; }
  </style>
</head>
<body>
  <table>
    <caption>Educational details</caption>
    <thead>
      <tr>
        <th scope="col" rowspan="2">Level</th>
        <th scope="col" rowspan="2">Institution</th>
        <th scope="colgroup" colspan="2">Result</th>
      </tr>
      <tr>
        <th scope="col">Year</th>
        <th scope="col">Score</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Class X</th>
        <td>City School</td>
        <td>2021</td>
        <td>94%</td>
      </tr>
      <tr>
        <th scope="row">Class XII</th>
        <td>City School</td>
        <td>2023</td>
        <td>91%</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="4">B.Tech in progress</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>
```

**What appears on screen:**

| Level | Institution | Result: Year | Result: Score |
| --- | --- | --- | --- |
| Class X | City School | 2021 | 94% |
| Class XII | City School | 2023 | 91% |
| B.Tech in progress (one cell across all four) | | | |

"Level" and "Institution" are each two rows tall, and "Result" sits above "Year" and "Score".

**Counting rule:** in every row, the sum of `colspan` values, plus cells still hanging down from a `rowspan` above, must equal the number of columns.

## Images

```html
<img src="images/asha.jpg" alt="Asha smiling in the library" width="200" height="200" loading="lazy">
```

| Attribute | Purpose |
| --- | --- |
| `src` | Path or URL of the image file |
| `alt` | Text shown if the image fails and read by screen readers. Required for meaningful images |
| `width`, `height` | Reserve space before download, so the page does not jump |
| `loading="lazy"` | Delays off-screen images |
| `srcset`, `sizes` | Offer several resolutions; the browser chooses |

For a purely decorative image write `alt=""` so screen readers skip it. Leaving `alt` out altogether makes many readers announce the file name.

| Format | Best for |
| --- | --- |
| JPEG | Photographs (lossy, no transparency) |
| PNG | Sharp graphics, transparency (lossless) |
| SVG | Icons and diagrams (vector, scales without blur) |
| WebP, AVIF | Smaller modern replacement for JPEG and PNG |
| GIF | Simple animation, 256 colours |

### Gallery with captions, audio and video (Lab 1, part 3 and bonus)

`figure` ties an image to its `figcaption`.

```html
<!-- gallery.html -->
<figure>
  <img src="images/hackathon.jpg" alt="Team at a hackathon table" width="300" height="200">
  <figcaption>Figure 1: Our first hackathon</figcaption>
</figure>

<video controls width="320" poster="images/thumb.jpg">
  <source src="media/intro.webm" type="video/webm">
  <source src="media/intro.mp4" type="video/mp4">
  Your browser does not support video.
</video>

<audio controls>
  <source src="media/theme.mp3" type="audio/mpeg">
  Your browser does not support audio.
</audio>
```

**What appears:** the photo with its caption below it, a video box with play controls showing the poster image until played, and an audio control bar. The browser uses the first `source` it can play. The inner text is shown only by browsers that do not know the element.

`autoplay` video is normally blocked unless it is also `muted`.

## Common mistakes

**1. Text or `div` directly inside a list.**

```html
<!-- wrong -->
<ul>
  <p>Chess</p>
</ul>

<!-- right -->
<ul>
  <li>Chess</li>
</ul>
```

Only `li` (and script-supporting elements) may be a child of `ul` and `ol`.

**2. Missing `alt`.** `<img src="a.png">` fails accessibility checks. Write `alt="Asha at her desk"` (a real description), or `alt=""` for decoration.

**3. Wrong span totals.** Writing `colspan="3"` next to two other cells in a three-column table creates extra columns and a ragged table.

**4. Backslashes or local paths.** `src="C:\Users\me\a.jpg"` works only on your computer. Use a relative path such as `images/a.jpg`. File names on most servers are case-sensitive.

**5. Stretched images.** Setting a `width` and `height` with a different ratio distorts the picture. In CSS use `width: 100%; height: auto;` or `object-fit: cover`.

## Exam notes

Memorise: the three list types and their tags; `caption`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`; `colspan` versus `rowspan`; `alt`, `figure`, `figcaption`; `controls` for audio and video.

**Likely questions**

1. *Difference between `ol` and `ul`?* `ol` items are ordered and numbered; `ul` items are unordered and bulleted.
2. *Which tags make a definition list?* `dl` for the list, `dt` for each term, `dd` for each description.
3. *`colspan` versus `rowspan`?* `colspan` merges cells horizontally across columns; `rowspan` merges vertically across rows.
4. *Why is `alt` important?* It is the text alternative for blind users and broken images, and helps search engines.
5. *Why give `width` and `height` on images?* The browser can reserve the space and avoid layout shift.
6. *SVG versus PNG?* SVG is vector and scales without loss; PNG is a raster grid of pixels and blurs when enlarged.
