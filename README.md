# Game of Life: Wealth Check

A phone website for the Reflection Room at GYF Pune. It asks 20 short questions about six wealths, and shows where a person is strong and where they can grow.

Live site: https://kevinkix.github.io/wealth-check/

Test link, with the Options button and the timer: https://kevinkix.github.io/wealth-check/?test

## Where to change things

- `content.js`: all the questions, tips and video times
- `index.html`: the pages and their text
- `app.css`: colours, sizes and spacing
- `app.js`: what happens on each tap

The site uses 20 of the 26 questions we wrote. The other 6 are kept aside at the end of `content.js`, so any of them can be brought back.

There is no build step. Change a file, and the site updates in a minute or two.

## Good to know

This is a test version. Names, emails and phone numbers are not saved or sent anywhere yet. When that is connected, change `TRIAL` to `false` in `app.js`.

The 3D parts use three.js (MIT licence, in `lib`).
