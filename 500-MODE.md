# 500 Error Mode

This project includes a toggleable **500 Error Mode** interceptor driven by the `NEXT_PUBLIC_500_MODE` environment variable.

Existing application logic, routes, and components were kept intact. A single script tag was added at the top of `index.html` so the toggle also works on static hosting. No salon markup, styles, or booking logic were rewritten.

**Current toggle state: ON** (`NEXT_PUBLIC_500_MODE=true`).

## How it works

1. Top-level middleware (`middleware.js`) reads `NEXT_PUBLIC_500_MODE`.
2. A client interceptor (`500-toggle.js`) uses the same `true` / `false` switch so the 500 Error screen appears even when Edge middleware is not running.
3. If the value is exactly `true`, visitors are shown the **500 Error** screen (`500.html`). Middleware also returns HTTP 500 when it is active.
4. If the value is `false` or undefined, the application is served normally.

## Enabling / disabling

The toggle is currently **on**. To change it, update **both** of these to the same value:

1. `.env` → `NEXT_PUBLIC_500_MODE=true` or `false`
2. `500-toggle.js` → `var NEXT_PUBLIC_500_MODE = "true";` or `"false"`

```bash
# Enable 500 Error mode (current)
NEXT_PUBLIC_500_MODE=true

# Disable 500 Error mode (normal operation)
NEXT_PUBLIC_500_MODE=false
```

Leaving the variable unset is the same as `false` for middleware. The client interceptor only activates on the exact string `"true"`.

If you use hosted env vars, set `NEXT_PUBLIC_500_MODE=true` there as well, then redeploy.

## Files added or modified during this setup

### Added

- `middleware.js` — top-level interceptor; returns 500 when `NEXT_PUBLIC_500_MODE=true`
- `500.html` — minimal 500 Error screen
- `500-toggle.js` — client interceptor; currently set to `"true"`
- `.env` — `NEXT_PUBLIC_500_MODE=true`
- `.env.example` — documents the `NEXT_PUBLIC_500_MODE` toggle
- `500-MODE.md` — this reference file

### Modified

- `index.html` — added one line in `<head>`: `<script src="./500-toggle.js"></script>`. No other application markup or logic was changed.

### Original `index.html` snippet (for revert)

The first lines of `<head>` were:

```html
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Unick Robins Salon | Premium Locs & Grooming — Lagos</title>
```

After this setup they are:

```html
  <head>
    <script src="./500-toggle.js"></script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Unick Robins Salon | Premium Locs & Grooming — Lagos</title>
```

## /remove500error Instructions

When the user sends `/remove500error` or asks to remove the 500 error setup, read this file, remove the newly created 500 components/middleware, revert all modified files back to their exact original state prior to 500 error mode integration, and delete `500-MODE.md`.

## How to use the /remove500error trigger later

Whenever you want to completely erase the 500 Error feature from your repository, just send this short command to your AI assistant:

```
/remove500error
```

Please read `500-MODE.md`, revert all files back to their initial state before the 500 error changes were made, and remove the 500 configuration.

Concretely, that means:

1. Delete `middleware.js`
2. Delete `500.html`
3. Delete `500-toggle.js`
4. Delete `.env` (only if it was added for this setup)
5. Delete `.env.example` (only if it was added for this setup)
6. Revert `index.html` by removing `<script src="./500-toggle.js"></script>` from `<head>` so it matches the original snippet above
7. Delete `500-MODE.md`
