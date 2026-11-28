# cassidoo-2026-11-23

This is a solution to the interview problem sent in [the Nov 23rd, 2026 issue of the rendezvous with cassidoo newsletter](https://cassidoo.co/newsletter/2026-11-22/) using TypeScript.

# Problem statement

You have two tables, a list of guests, and pairs of guests who can’t sit at the same table. Return `true` if you can seat everyone while respecting those pairs, or `false` otherwise.

## Example:

```
> canSeat(["Ang", "Ben", "Cam"], [["Ang", "Ben"], ["Ben", "Cam"]]);
// true

> canSeat(["Ang", "Ben", "Cam"], [
  ["Ang", "Ben"], ["Ben", "Cam"], ["Cam", "Ang"]
]);
// false

> canSeat(["Ang", "Ben", "Cam"], []);
// true
```

# Solution

# React app

Run `npm run dev` to start the empty React app. Tailwind CSS is included for styling. Use `npm run build:app` to create a production build in `web-dist`.

## GitHub Pages

Followed instructions at https://vite.dev/guide/static-deploy to deploy to GitHub Pages.