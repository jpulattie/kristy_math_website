# Turtle Times (math_website)

A Next.js wrapper around the standalone "Turtle Times" multiplication-practice
page, set up to deploy to Vercel's free tier.

## How the home page works

The home page is served **byte-identical** to the original
`content/turtle-times.html` file -- not re-rendered through React. An App
Router [Route Handler](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
at `app/route.js` returns its exact HTML/CSS/inline-script on `GET /`, so all
of the page's imperative DOM/event-handler code runs exactly as it did as a
plain static file.

The HTML is embedded (JSON-escaped) in `lib/turtleTimesHtml.js`, generated
from `content/turtle-times.html`.

## Editing the page

Edit `content/turtle-times.html`, then regenerate `lib/turtleTimesHtml.js`:

```bash
python3 - <<'PY'
import json
html = open("content/turtle-times.html", encoding="utf-8").read()
with open("lib/turtleTimesHtml.js", "w", encoding="utf-8") as f:
    f.write("// Generated from content/turtle-times.html. Do not hand-edit -- edit the\n")
    f.write("// source HTML and regenerate (see README) instead.\n")
    f.write("export const turtleTimesHtml = " + json.dumps(html) + ";\n")
PY
```

## Local dev

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying to Vercel (free tier)

Either:

- Push this repo to GitHub and import it at https://vercel.com/new, or
- From this folder, run `vercel` (and `vercel --prod` to deploy to
  production) using the Vercel CLI.

No environment variables or external services are required.
