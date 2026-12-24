---
title: "DOM Basics and Event Handling"
summary: "Selecting and changing elements, event handlers such as onclick, onchange and onmouseover, propagation and delegation."
---

# DOM Basics and Event Handling

## The idea

The **DOM** (Document Object Model) is the browser's in-memory tree of the page. Every element, attribute and piece of text is an object. JavaScript changes the page by changing these objects, and the screen updates.

An **event** is a signal that something happened: a click, a key press, a finished download. An **event handler** is the function that runs in response.

```mermaid
flowchart TD
  W["window"] --> D["document"]
  D --> H["html"]
  H --> HEAD["head"]
  H --> B["body"]
  B --> H1["h1#title"]
  H1 --> T["text node: Welcome"]
  B --> F["form#login"]
  F --> I["input#user"]
  F --> BTN["button"]
```

## Selecting elements

| Method | Returns |
| --- | --- |
| `document.getElementById("user")` | One element or `null` |
| `document.querySelector(".card p")` | First match of a CSS selector |
| `document.querySelectorAll("li")` | Static `NodeList` of all matches |
| `document.getElementsByClassName("x")` | **Live** `HTMLCollection` |

A script must run **after** the elements exist: put it at the end of `body`, or use `<script src="app.js" defer></script>` in the head.

## Reading and changing

| Task | Code |
| --- | --- |
| Read or set plain text | `el.textContent` |
| Parse a string as HTML | `el.innerHTML` (dangerous with user data) |
| Value typed in a control | `input.value` |
| Checkbox state | `box.checked` |
| Style one property | `el.style.backgroundColor = "gold"` |
| Toggle a CSS class | `el.classList.add / remove / toggle / contains` |
| Attributes | `el.getAttribute`, `el.setAttribute` |
| Create and insert | `document.createElement("li")`, `parent.append(li)` |
| Remove | `el.remove()` |

> [!CAUTION]
> Never put user input into `innerHTML`. Input such as `<img src=x onerror="alert(1)">` would run as code. This is **cross-site scripting (XSS)**. Use `textContent`.

## Attaching handlers

```html
<button onclick="sayHi()">A</button>   <!-- 1. HTML attribute -->
```

```js
btn.onclick = sayHi;                        // 2. DOM property: only one handler
btn.addEventListener("click", sayHi);       // 3. listener: many allowed
btn.removeEventListener("click", sayHi);    // needs the same function reference
```

Option 3 is preferred because it keeps JavaScript out of the HTML and allows several handlers.

| Event | Attribute | Fires when |
| --- | --- | --- |
| `click` | `onclick` | Element is clicked (or activated by keyboard on a button) |
| `change` | `onchange` | A value is committed: on blur for text boxes, immediately for checkbox, radio and select |
| `input` | `oninput` | Every edit, keystroke by keystroke |
| `mouseover` | `onmouseover` | Pointer enters the element or one of its children |
| `mouseout` | `onmouseout` | Pointer leaves the element or moves to a child |
| `mouseenter`, `mouseleave` | | Like the two above but do not bubble |
| `keydown`, `keyup` | | Keyboard keys |
| `submit` | `onsubmit` | A form is submitted |
| `DOMContentLoaded` | | HTML has been parsed |

## The event object and propagation

The handler receives an object with `type`, `target` (where the event started), `currentTarget` (whose handler is running), `preventDefault()` (cancel default action such as form submit) and `stopPropagation()`.

```mermaid
sequenceDiagram
  participant D as document
  participant U as ul
  participant L as li (clicked)
  D->>U: 1. capture phase (going down)
  U->>L: 2. target phase
  L->>U: 3. bubble phase (going up)
  U->>D: handlers on ancestors run
```

Handlers run in the bubble phase unless you pass `{ capture: true }`.

**Event delegation:** attach one listener to a parent and use `event.target` to find which child was clicked. It works even for children added later.

## Worked example: login page behaviour (Lab 3, the DOM part)

```html
<!-- login.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Login</title>
  <style>.hot { background: #fff8c4; }</style>
</head>
<body>
  <label for="user">Email</label>
  <input id="user" type="email">
  <label for="pin">PIN</label>
  <input id="pin" type="password" inputmode="numeric">
  <button id="go">Login</button>
  <p id="msg" role="status"></p>
  <script src="login.js"></script>
</body>
</html>
```

```js
// login.js
const account = { username: "asha@vit.ac.in", pin: 4821 };
const userBox = document.getElementById("user");
const pinBox = document.getElementById("pin");
const msg = document.getElementById("msg");

document.getElementById("go").onclick = () => {
  const ok = userBox.value.trim() === account.username &&
             Number(pinBox.value) === account.pin;
  msg.textContent = ok ? "Welcome!" : "Invalid email or PIN";
  msg.style.color = ok ? "green" : "crimson";
};

userBox.onmouseover = () => userBox.classList.add("hot");
userBox.onmouseout = () => userBox.classList.remove("hot");
userBox.onchange = () => { msg.textContent = `Email set to ${userBox.value}`; };
```

**What happens:** hovering the email box tints it yellow. Typing an address and tabbing away shows "Email set to" followed by that address. Clicking **Login** with `asha@vit.ac.in` and `4821` shows a green "Welcome!"; anything else shows a red error.

(The stored credentials are visible to anyone who opens the source; real authentication happens on a server.)

## Second example: a queued hint panel (Lab 1 feedback)

Lab 1 asks that hints appear **one after another** even when the user edits fields quickly. Keep a queue and a "busy" flag.

```html
<!-- hints.html -->
<form id="profile">
  <input name="name" placeholder="Name">
  <input name="email" type="email" placeholder="Email">
</form>
<div id="panel" aria-live="polite"></div>
<script>
  const queue = [];
  let busy = false;
  const panel = document.getElementById("panel");

  function hintFor({ name, value }) {
    if (value.trim() === "") return `${name}: this field is empty`;
    if (name === "email" && !value.includes("@")) return "email: add an @";
    return `${name}: looks good`;
  }

  function showNext() {
    const hint = queue.shift();
    if (hint === undefined) { busy = false; return; }
    busy = true;
    panel.textContent = hint;
    setTimeout(showNext, 1500);
  }

  document.getElementById("profile").addEventListener("change", (e) => {
    queue.push(hintFor(e.target));   // one listener handles every field
    if (!busy) showNext();
  });
</script>
```

**What happens:** if you fill both fields within a second, the panel shows the name hint for 1.5 s and then the email hint. No hint is skipped or overlapped, because a new timer starts only when the previous one ends.

## Adding and removing list items safely

```html
<ul id="list"></ul>
<script>
  const list = document.getElementById("list");
  for (const task of ["Read", "<b>Revise</b>"]) {
    const li = document.createElement("li");
    li.textContent = task;
    list.append(li);
  }
  list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") e.target.remove();
  });
</script>
```

**What appears:** two bullets, "Read" and the literal text `<b>Revise</b>` (not bold, so it is safe). Clicking an item removes it.

## Common mistakes

**1. Calling the function while assigning.**

```js
btn.onclick = save();   // wrong: runs now, stores the return value
btn.onclick = save;     // right
```

**2. Script before the elements**, giving `Cannot set properties of null`. Add `defer` or move the script.

**3. Treating a `NodeList` as one element.** `querySelectorAll(".a").onclick = f` does nothing; loop with `for...of`.

**4. Forgetting `preventDefault()`** in a submit handler, so the page reloads and your message vanishes.

**5. Expecting `onchange` on every keystroke.** Use `oninput`.

## Exam notes

Memorise: DOM definition; the selection methods; `textContent` versus `innerHTML`; the three ways to attach handlers; capture, target, bubble; `onclick`, `onchange`, `onmouseover`.

**Likely questions**

1. *What is the DOM?* A tree-shaped programming interface to the document that scripts can read and change.
2. *`onchange` versus `oninput`?* `change` fires when the value is committed; `input` fires on every edit.
3. *What is event bubbling?* The event travels from the target up through its ancestors.
4. *What is event delegation and why use it?* One parent listener serves many children, including later ones, with less code and memory.
5. *Why is `addEventListener` better than `onclick`?* It allows several listeners and options and keeps markup clean.
