---
topic: Semantic Landmarks & Accessible Forms
category: HTML & CSS / 01 - Semantic HTML & Accessibility
type: concept+code
priority: critical
related_code: ./01-semantic-landmarks-and-forms.html
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Semantic Landmarks & Accessible Forms

## 1. Landmarks & Native Elements
- Prefer `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>` over generic `<div>` soup — screen readers jump directly between landmarks!
- **Rule #1 of ARIA**: Never use a clickable `<div onclick>` when native `<button type="button">` gives keyboard Enter/Space, focusability, and role for free!
- **`<button>` vs `<a>`**: `<button>` performs an **action**; `<a href>` **navigates** to a URL.

## 2. Accessible Form Checklist
- Always pair `<label for="email">` with `<input id="email">` (never rely on `placeholder` alone!).
- Connect inline error text via **`aria-describedby="email-error"`** and **`aria-invalid="true"`**.
- Group radio buttons/checkboxes inside **`<fieldset>` + `<legend>`**.
