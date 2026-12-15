# Devpost submission draft — FitFirst (HackTheFashion Global'26)

**Project name:** FitFirst — see it on you, size it right
**Track:** Try-On Commerce
**Tagline:** Clothsy AI virtual try-on + size confidence for batik, kebaya and one-of-one thrift sellers.

## Inspiration
Online fashion is guesswork, and returns eat small sellers alive. For batik,
modern kebaya and one-of-one thrift pieces there is no size swap — a wrong
guess is a lost sale plus return shipping. Big platforms solve this with
try-on; small Indonesian sellers cannot.

## What it does
Pick a piece from a small-seller catalogue, get a category-aware size
recommendation with confidence % and return-risk band, then see it on your own
body with a Clothsy AI virtual try-on (explicit adult consent, server-side API
key, catalogue-only garments, idempotency keys). A seller calculator turns
return rate into yearly IDR savings.

## How we built it
Node.js + Express + Multer + official `clothsy-ai` SDK
(`POST /images` → `POST /tryons` → poll `GET /tryons/:id`), zero-build vanilla
frontend, shared unit-tested size engine. Demo mode (clearly labelled) lets
judges test free; one env var switches to live Clothsy try-ons.

## Challenges
Sizing a kebaya top and an oversize hoodie with one engine; keeping credits
safe (garment URLs only from the server catalogue, never the browser);
consent-gating photo processing.

## Accomplishments
Complete end-to-end flow testable without a key; size engine unit tests pass;
consent + idempotency + AI-labelling built in from the start.

## What's next
Live key from the hackathon form (100 credits), real seller catalogue photos,
shareable try-on cards for WhatsApp commerce, size-feedback loop from kept orders.

## Built with
Node.js, Express, Clothsy AI try-on API, vanilla JS.

## Links
- Repo: https://github.com/gintamarudy/fitfirst-tryon
- Video: (YouTube, after upload)
- Testing: clone, `npm install`, `node server.js` — demo mode, no login.
