---
id: form
version: 0.1.0
lifecycle: interim
---

# Form

## 1. Requirements

## 2. Rules and reasons

Adobe adaptive form (the source's own `form` block, also mounted by its
`embed-adaptive-form` block): renders an AEM Forms JSON definition as a native
form and submits to the same AEM Forms submission service (embed passthrough,
dynamic-features row f-adaptive-forms).

Authoring rows (either shape, as on the source):
  - a code block (`<pre><code>`) holding the form definition JSON, or
  - a link to a form document (e.g. /content/forms/af/<site>/<form>) whose
    `.plain.html` carries that code block (fetched at decoration).

@ew-exempt all — definition-driven form; the authored rows are the JSON/link config
