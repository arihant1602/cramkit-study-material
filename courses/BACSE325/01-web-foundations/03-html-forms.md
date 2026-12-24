---
title: "HTML Forms"
summary: "Form element, input types, labels, radio buttons and checkboxes, built-in validation and how data is submitted."
---

# HTML Forms

## The idea

A form is how a web page **collects input and sends it somewhere**. The user fills controls, presses submit, and the browser packages the values as `name=value` pairs and sends an HTTP request.

**Definition.** The `<form>` element represents a section of interactive controls for submitting information to a server.

## How submission works

```mermaid
sequenceDiagram
  participant U as User
  participant B as Browser
  participant S as Server
  U->>B: Fills fields and presses Submit
  B->>B: Runs built-in validation
  alt some field is invalid
    B-->>U: Shows message, nothing is sent
  else all valid
    B->>S: HTTP request with name=value pairs
    S->>S: Validates again, processes data
    S-->>B: Response page or redirect
  end
```

| Form attribute | Meaning |
| --- | --- |
| `action` | URL that receives the data; default is the current page |
| `method` | `get` (default) or `post` |
| `enctype` | Encoding for `post`: `application/x-www-form-urlencoded` (default), `multipart/form-data` (needed for file upload), `text/plain` |
| `novalidate` | Turns off built-in validation |
| `autocomplete` | `on` or `off` |

| | GET | POST |
| --- | --- | --- |
| Where data goes | Query string in the URL | Request body |
| Visible in history and logs | Yes | Not in the URL |
| Can be bookmarked | Yes | No |
| Size | Limited by URL length | Much larger |
| Use for | Searching, filtering | Login, creating or changing data |

POST is **not encryption**. Only HTTPS protects the data on the network.

## Controls

| Control | Markup | Notes |
| --- | --- | --- |
| Single-line text | `input type="text"` | |
| Password | `input type="password"` | Hides characters on screen only |
| Email, URL, phone | `type="email"`, `url`, `tel` | `email` and `url` are format checked; `tel` is not |
| Number, range | `type="number"`, `range` | `min`, `max`, `step` |
| Date and time | `type="date"`, `time` | Value of a date is `YYYY-MM-DD` |
| Radio button | `type="radio"` | Same `name` = one group, choose one |
| Checkbox | `type="checkbox"` | Independent on/off choices |
| File | `type="file"` | Needs `multipart/form-data` |
| Hidden | `type="hidden"` | Not shown, but the user can still edit it |
| Multi-line text | `textarea` | Value is its content |
| Drop-down | `select` with `option` | `multiple` allows several |
| Button | `button type="submit"`, `reset`, `button` | Default type inside a form is `submit` |

**Rules that matter**

- A control **without a `name` is not submitted**.
- An unchecked checkbox or radio is not submitted at all.
- A checked checkbox without `value` sends `on`.
- `disabled` controls are not submitted; `readonly` controls are.

### Labels and grouping

Connect a `label` to a control with `for` matching the control's `id`, or wrap the control inside the label. Clicking the label then focuses the control. `placeholder` is not a label: it disappears when typing starts. `fieldset` with `legend` groups related controls, especially radio buttons.

## Built-in validation attributes

| Attribute | Checks |
| --- | --- |
| `required` | Not empty (or ticked / selected) |
| `type="email"` | Looks like an email address |
| `minlength`, `maxlength` | Text length |
| `min`, `max`, `step` | Numeric or date range |
| `pattern` | Value must match the whole regular expression |

These give a quick, friendly check in the browser. They are **not security**: anyone can remove the attributes or send a request with `curl`, so the server must validate again.

## Worked example: registration form (Lab 1, part 4)

```html
<!-- register.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Join the club</title>
</head>
<body>
  <h1>Join the club</h1>
  <form action="/register" method="post">
    <p>
      <label for="fullname">Name</label>
      <input id="fullname" name="fullname" type="text" required minlength="2">
    </p>
    <p>
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required>
    </p>
    <p>
      <label for="pwd">Password</label>
      <input id="pwd" name="password" type="password" required minlength="8" autocomplete="new-password">
    </p>
    <fieldset>
      <legend>Year of study</legend>
      <label><input type="radio" name="year" value="1" required> First</label>
      <label><input type="radio" name="year" value="2"> Second</label>
    </fieldset>
    <fieldset>
      <legend>Interests</legend>
      <label><input type="checkbox" name="interest" value="web"> Web</label>
      <label><input type="checkbox" name="interest" value="ml"> ML</label>
    </fieldset>
    <p>
      <label for="branch">Branch</label>
      <select id="branch" name="branch" required>
        <option value="">Choose one</option>
        <option value="cse">CSE</option>
        <option value="ece">ECE</option>
      </select>
    </p>
    <p>
      <label for="bio">About you</label>
      <textarea id="bio" name="bio" rows="3" maxlength="200"></textarea>
    </p>
    <button type="submit">Register</button>
    <button type="reset">Clear</button>
  </form>
</body>
</html>
```

**What appears:** labelled text boxes, two grouped boxes with borders and titles, a drop-down, a text area and two buttons. Pressing **Register** on an empty form shows a browser bubble such as "Please fill out this field" on the Name box (the exact wording depends on the browser) and sends nothing.

**What is sent** for name `Asha R`, email `asha@example.com`, password `secret123`, year 2, both interests and CSE:

```text
fullname=Asha+R&email=asha%40example.com&password=secret123&year=2&interest=web&interest=ml&branch=cse&bio=
```

Spaces become `+`, `@` becomes `%40`, and two checked boxes with one name appear twice.

The `required` on an empty-valued first `option` works because the choice "Choose one" submits an empty string, which counts as missing.

## Second example: a search form using GET

```html
<form action="/search" method="get">
  <label for="q">Search notes</label>
  <input id="q" name="q" type="search">
  <button>Go</button>
</form>
```

Typing `box model` and pressing Enter loads `/search?q=box+model`, which can be bookmarked. The button has no `type`, so it is a submit button.

## Common mistakes

**1. Forgetting `name`.**

```html
<input id="email" type="email">               <!-- wrong: never submitted -->
<input id="email" name="email" type="email">  <!-- right -->
```

**2. Radio buttons with different names.** `name="y1"` and `name="y2"` lets the user pick both. Give the group one name.

**3. A helper button that submits the form.** Inside a form, `<button>Show password</button>` submits. Write `<button type="button">Show password</button>`.

**4. Sending a password with GET.** It lands in the address bar, history and server logs. Use `post` over HTTPS.

**5. Trusting the browser check.** The server must check type, length and range itself.

## Exam notes

Memorise: GET versus POST; `name` is what gets submitted; radio versus checkbox; validation attributes; `label for` with `id`.

**Likely questions**

1. *Difference between GET and POST?* GET puts data in the URL and is for retrieving; POST puts it in the body and is for changing data.
2. *Purpose of `label`?* It names a control for accessibility and enlarges its clickable area.
3. *How are radio buttons made exclusive?* By giving them the same `name`.
4. *Which `enctype` uploads files?* `multipart/form-data` with `method="post"`.
5. *Is `required` enough to secure a form?* No. Client checks can be bypassed; validate on the server.
6. *Name four HTML5 input types.* `email`, `number`, `date`, `range`.
