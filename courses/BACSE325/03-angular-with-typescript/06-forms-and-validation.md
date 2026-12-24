---
title: "Angular Forms and Validation"
summary: "Template-driven and reactive forms, built-in and custom validators, control states, error messages and the event booking lab."
---

# Angular Forms and Validation

## The idea

Angular tracks every form control for you: its value, whether it is valid, and whether the user has touched it. You use that information to show errors and to block bad submissions.

## Two approaches

| | Template-driven | Reactive |
| --- | --- | --- |
| Where the form is defined | In the template with `ngModel` | In the class with `FormGroup` and `FormControl` |
| Import | `FormsModule` | `ReactiveFormsModule` |
| Validation rules | HTML attributes | Validator functions |
| Best for | Simple forms | Complex, dynamic, testable forms |

(Angular also has **signal forms**, a newer third API; the two above are what courses and most existing code use.)

## Control states

| State | True when |
| --- | --- |
| `valid` / `invalid` | All validators pass / some fail |
| `pristine` / `dirty` | Value unchanged / changed by the user |
| `untouched` / `touched` | Not yet blurred / focus has left it |
| `errors` | Object such as `{ required: true }` or `{ min: { min: 1, actual: 0 } }` |

Angular also adds the CSS classes `ng-valid`, `ng-invalid`, `ng-dirty`, `ng-touched`.

```mermaid
stateDiagram-v2
  [*] --> Untouched
  Untouched --> Dirty: user types
  Dirty --> Invalid: rule fails
  Dirty --> Valid: rules pass
  Invalid --> Valid: corrected
  Valid --> Invalid: broken again
  Valid --> Submitted: submit
  Submitted --> [*]
```

## Worked example: event booking, template-driven (Lab 8)

```ts
// src/app/app.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  styles: `.picked { background: #cfe2ff; } small { color: crimson; display: block; }`,
  template: `
    <h1>Event Booking</h1>
    <form #f="ngForm" (ngSubmit)="book(f)" novalidate>
      <fieldset [disabled]="submitted">
        <label>Name
          <input name="name" [(ngModel)]="name" #n="ngModel" required minlength="2">
        </label>
        <small *ngIf="n.invalid && (n.touched || f.submitted)">
          Name is required (2 letters or more)
        </small>

        <label>Event
          <select name="event" [(ngModel)]="event" #ev="ngModel" required>
            <option value="">Choose</option>
            <option *ngFor="let e of events" [value]="e">{{ e }}</option>
          </select>
        </label>
        <small *ngIf="ev.invalid && (ev.touched || f.submitted)">Choose an event</small>

        <label>Tickets
          <input type="number" name="tickets" [(ngModel)]="tickets" #t="ngModel"
                 required min="1" max="5">
        </label>
        <small *ngIf="t.invalid && (t.touched || t.dirty || f.submitted)">
          Enter 1 to 5 tickets
        </small>

        <ul>
          <li *ngFor="let e of events" [ngClass]="{ picked: e === event }">{{ e }}</li>
        </ul>

        <button type="submit">Book</button>
      </fieldset>
    </form>

    <div *ngIf="submitted">
      <h2>Booking confirmed</h2>
      <p>{{ name }}: {{ tickets }} ticket(s) for {{ event }}</p>
    </div>
  `,
})
export class App {
  events = ['Hackathon', 'Robo race', 'Quiz'];
  name = '';
  event = '';
  tickets: number | null = 1;
  submitted = false;

  book(form: NgForm) {
    if (form.invalid) return;
    this.submitted = true;
  }
}
```

**What appears:** three fields, the list of events and a **Book** button. Submitting empty shows the name and event messages. Typing `9` in tickets immediately shows "Enter 1 to 5 tickets". The chosen event is shaded blue. With valid data, the confirmation appears and the whole form is greyed out, so it cannot be sent twice.

Points to note:

- A `name` attribute is **required** on every `ngModel` inside a form.
- `#f="ngForm"` and `#n="ngModel"` are template reference variables to the Angular objects.
- `(ngSubmit)` prevents the page reload.

## The same rules as a reactive form

```ts
// src/app/booking.ts
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators,
         AbstractControl, ValidationErrors } from '@angular/forms';

function noDigits(control: AbstractControl): ValidationErrors | null {
  return /\d/.test(control.value ?? '') ? { noDigits: true } : null;
}

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="save()">
      <input formControlName="name" placeholder="Name">
      @if (form.controls.name.touched && form.controls.name.hasError('noDigits')) {
        <small>No digits allowed</small>
      }
      <input formControlName="email" placeholder="Email">
      <input type="number" formControlName="tickets">
      <button [disabled]="form.invalid || form.disabled">Book</button>
    </form>
    <p>{{ summary() }}</p>
  `,
})
export class Booking {
  private fb = inject(FormBuilder);
  summary = signal('');

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), noDigits]],
    email: ['', [Validators.required, Validators.email]],
    tickets: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
  });

  save() {
    this.summary.set(JSON.stringify(this.form.getRawValue()));
    this.form.disable();
  }
}
```

**What appears:** the button stays disabled until all three values are valid. A custom validator returns `null` when the value is fine, or an error object when not. After submitting, the values are printed and the controls are disabled. The button also tests `form.disabled` because a disabled form counts as neither valid nor invalid, so `form.invalid` alone would switch the button back on.

## Built-in validators

| Attribute (template) | `Validators` (reactive) | Error key |
| --- | --- | --- |
| `required` | `Validators.required` | `required` |
| `minlength="2"` | `Validators.minLength(2)` | `minlength` |
| `maxlength="9"` | `Validators.maxLength(9)` | `maxlength` |
| `min="1"`, `max="5"` | `Validators.min(1)`, `max(5)` | `min`, `max` |
| `email` | `Validators.email` | `email` |
| `pattern="[0-9]+"` | `Validators.pattern(...)` | `pattern` |

As always, the server must validate again.

## Common mistakes

**1. No `name` attribute** with `ngModel` in a form: Angular throws an error.

**2. Showing errors immediately.** Combine with `touched` or `submitted`.

**3. Wrong module.** `formGroup` needs `ReactiveFormsModule`; `ngModel` needs `FormsModule`.

**4. `Validators.required()` with brackets** in the array. Pass the function: `Validators.required`. (`min(1)` is called because it builds a validator.)

## Exam notes

Memorise: template-driven versus reactive; control states; `FormsModule` and `ReactiveFormsModule`; common validators; `ngSubmit`.

**Likely questions**

1. *Two form approaches in Angular?* Template-driven and reactive.
2. *`dirty` versus `touched`?* Dirty means the value changed; touched means the control lost focus.
3. *How do you show an error for one field?* Export `ngModel` to a variable and test `invalid && touched`.
4. *How do you write a custom validator?* A function that takes a control and returns an error object or `null`.
5. *How do you prevent double submission?* Disable the form or button after submitting.
