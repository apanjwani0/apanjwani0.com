export type ToolStatus = 'live' | 'wip' | 'external' | 'disabled'

export interface Tool {
  slug: string
  title: string
  description: string
  status: ToolStatus
  href?: string  // required when status === 'external'
  seoTitle?: string
  /** The page's h1 when it should say more than the title (the title stays the name on cards and breadcrumbs). */
  heading?: string
  metaDescription?: string
  intro?: string
  seoContent?: string
  /** Comma-separated search terms — feeds the page <meta name="keywords"> and the
      WebApplication JSON-LD, matching how games carry keywords. */
  keywords?: string
}

export const tools: Tool[] = [
  {
    slug: 'webhook-inspector',
    title: 'Webhook Inspector',
    description: 'Get a unique URL, send any webhook to it, and inspect the requests live.',
    status: 'live',
    seoTitle: 'Free Webhook Tester Online — Webhook Inspector',
    metaDescription: 'Free online webhook tester: get a URL, send a test webhook to it and watch the headers and body arrive live. Check Stripe, GitHub or Slack signatures too.',
    keywords: 'webhook tester, webhook inspector, test webhook, webhook debugger, request bin, requestbin, http request inspector, capture webhook, inspect webhook, webhook url, receive webhook, webhook.site alternative, test http request, mock http endpoint, webhook testing tool, online webhook, debug webhook, http echo, request catcher, verify webhook signature, webhook signature checker, stripe signature verification, x-hub-signature-256, slack signing secret, shopify hmac, webhook hmac, signature mismatch, raw body hmac',
    intro: 'A live webhook and HTTP request tester that uses a real server, not just your browser. You get a unique capture URL that is saved on this device so you can reuse and share it; point any webhook sender or HTTP client at it — Stripe, GitHub, Slack, Shopify, Zapier, a cron job, or your own code — and every request it makes appears here within a couple of seconds, complete with the method, query string, every header, and the raw or pretty-printed body. Expand any request to read the full details, copy the body in one click, and clear the log when you are done. The capture URL doubles as a controllable HTTP target for debugging clients: append ?status=500 to make it return that status and exercise your retry logic, ?delay=2000 to simulate a slow upstream (2s is the cap), or ?echo=1 to have it send your request body straight back. Send a sample request with one button to see it work immediately. Paste the signing secret and every captured request is checked against it: Stripe, GitHub, Slack and Shopify are recognised from their headers and verified with the exact payload each one signs, and for any other sender the raw body is HMAC-ed with SHA-256, SHA-1 and SHA-512 and matched against every header, which tells you which header is the signature and how it is encoded. It keeps "correctly signed" and "still inside the replay window" as separate answers, and it never takes the algorithm from a label inside the message. The secret is used in your browser with Web Crypto and is never saved or uploaded. Captured requests live on the server only long enough to inspect — a few hours of inactivity — and are visible only to whoever holds the unguessable URL: there is no account and no public listing. Press R to refresh, C to clear, N for a fresh URL, and P to pause the live feed.',
    seoContent: `## What is a webhook tester?

A webhook tester gives you a temporary web address that accepts any request and shows you exactly what was sent. Point a service at it to see what its webhook really looks like before you write the code that receives it.

## How to test a webhook

1. Copy the URL at the top of the page. It is made for you and saved on this device.
2. Paste it into the webhook settings of the service you are testing, or press Send test request.
3. Watch the request appear in the list, then open it to read the method, headers and body.

## Good to know

Anyone who has the URL can read its requests, so do not share it, and do not send real secrets. Requests are dropped after a few hours of inactivity, and bodies over 64 KB are cut short. To see how your client handles a failure, add ?status=500 to the URL and it will answer with that status.`,
  },
  {
    slug: 'link-peek',
    title: 'Link Peek',
    description: 'Preview how a URL unfurls in Slack, X and iMessage — and lint its Open Graph tags.',
    status: 'live',
    seoTitle: 'Twitter (X) Link Preview Checker & Tester — Link Peek',
    heading: 'Link Peek: Twitter (X) Link Preview Checker',
    metaDescription: 'Twitter link preview checker: paste a URL to see how it looks on X, Slack and iMessage, and find missing or wrong Open Graph and Twitter Card tags.',
    keywords: 'link preview checker, open graph checker, og tag tester, twitter card validator, unfurl preview, social share preview, og:image checker, meta tag preview, slack link preview, imessage link preview, link unfurler, opengraph debugger, social card preview, og debugger, check open graph tags, preview link before sharing, twitter card preview, facebook debugger alternative',
    intro: 'A free link preview checker. Paste a URL to see how it will look when you share it on X (Twitter), Slack and iMessage, and to find missing or wrong Open Graph and Twitter Card tags.',
    seoContent: `## What is a link preview?

When you paste a link into X (Twitter), Slack or iMessage, the app fetches the page and reads a few meta tags in its head, mainly Open Graph and Twitter Card tags. It uses them to build the title, description and image shown under the link. Link Peek shows you that preview before you share the link.

## How X (Twitter) builds a link preview

X shows a card only when the page has a twitter:card tag. Its value picks the layout: summary puts a small square image beside the title, and summary_large_image puts a wide image above it. For each part of the card, X reads its own tag first and falls back to the Open Graph one:

- Title: twitter:title, then og:title, then the page title.
- Description: twitter:description, then og:description, then the meta description.
- Image: twitter:image, then og:image.

A wide card image looks right at about 1.91 to 1, such as 1200 by 630 pixels, and needs a full https address. X's own Card Validator no longer shows a preview, so Link Peek draws the X card from these same rules.

## How to check a link

1. Paste the full address, starting with https://, into the box. You can also choose which bot to fetch the page as, such as Slackbot or Twitterbot.
2. Press Preview.
3. Look at the three previews, then read the list of problems. Copy the corrected meta tags and paste them into your page.

## Good to know

Apps keep an old preview for a while, so a link you already shared may still look wrong after you fix the tags. Only public web addresses can be checked.`,
  },
  {
    slug: 'dns-sightline',
    title: 'DNS Sightline',
    description: 'Ask three public resolvers the same questions at once — and read the answer they disagree about.',
    status: 'live',
    seoTitle: 'DNS Checker — Compare Resolvers, SPF, DMARC & CAA',
    metaDescription: 'Query A, AAAA, MX, TXT, CAA and more from three public resolvers and diff the answers. Counts the SPF 10-lookup limit, checks DMARC, CAA and dangling CNAMEs.',
    keywords: 'dns checker, dns propagation checker, dns lookup, dig online, dns resolver comparison, check dns records, spf checker, spf record checker, spf 10 lookup limit, too many dns lookups, spf permerror, dmarc checker, dmarc record checker, dmarc alignment, dmarc policy, caa record checker, caa lookup, certificate authority authorization, mx record checker, mx lookup, mx cname, dangling cname, subdomain takeover checker, cname at apex, nxdomain, txt record lookup, soa record, dns propagation, why is my dns not updating, email authentication checker',
    intro: 'A DNS checker that asks three independent public resolvers — Cloudflare, Google and Quad9 — the same eight questions at the same moment, from this site\'s server, and puts the answers side by side. The interesting output is not the records; any dig gives you those. It is the disagreement, because that is what propagation lag, a split-horizon zone, geo-routing and a stale cache all look like from outside, and you cannot see any of them by asking one resolver. TTL and record order are deliberately excluded from the comparison — every resolver counts its own TTL down from whenever it happened to fetch the record, and round-robin address sets are rotated on purpose, so a comparison that included either would report every load-balanced domain on the internet as broken. A resolver that returns nothing while the others answer is reported separately as filtering rather than as a zone problem, because those want different fixes. Then it is correct about the things people get wrong. The SPF ten-lookup limit is counted the way a receiving mail server counts it: every include, a, mx, ptr, exists and redirect term across the whole recursive evaluation, including the ones inside each included record — which is how a tidy three-mechanism record that includes three providers turns out to cost fourteen and become a permerror the day you add a fourth, while checkers that count the top level tell you it is fine. Every term is listed with the record it came from. DMARC is read as a separate question from SPF: alignment is what DMARC actually tests, so strict aspf means a provider bouncing your mail from its own domain passes SPF and fails DMARC anyway, and a second DMARC record does not merge with the first — it discards both and silently switches enforcement off. CAA is walked up the tree the way a CA walks it, stopping at the closest ancestor that publishes anything, because a policy set at the apex governs a host that has none of its own; pick the CA you are renewing with and it will tell you whether that CA is permitted, including the issuewild rule that replaces issue for wildcards rather than adding to it. It also flags an MX pointing at a CNAME, which RFC 2181 forbids and strict senders refuse, a CNAME at the zone apex, and a dangling CNAME pointing at a name that no longer exists — naming the hosted service on the other end, because that is a subdomain takeover waiting for whoever registers it next. Every finding quotes the record it rests on. Nothing is stored, and the only hosts this tool contacts are the three resolvers.',
  },
  {
    slug: 'chainsaw',
    title: 'Chainsaw',
    description: 'Dial a host and read the TLS chain it really serves — including the intermediate it forgot to send.',
    status: 'live',
    seoTitle: 'SSL Certificate Checker — Is Your TLS Chain Complete?',
    metaDescription: 'Check a host\'s TLS certificate chain from a real server: expiry, SANs, key type, and the missing intermediate that works in browsers but fails in curl.',
    keywords: 'ssl certificate checker, tls certificate checker, ssl checker, certificate chain checker, incomplete chain, missing intermediate certificate, ssl chain tester, check certificate expiry, certificate expiration checker, san checker, subject alternative name, wildcard certificate checker, ssl handshake test, openssl s_client alternative, cert chain order, fullchain pem, unable to get local issuer certificate, x509 certificate signed by unknown authority, tls version checker, ocsp stapling check, self signed certificate, certificate hostname mismatch',
    intro: 'A TLS certificate checker that opens a real connection, because a browser will not let a page near a handshake. Type a hostname — with a port if it is not 443 — and this site\'s server dials it, reads every certificate off the wire, and reports what is there. The question worth asking first is the one browsers hide: does the server send its intermediate certificates? Chrome and Safari cache intermediates and will quietly fetch a missing one, so the padlock appears and nothing looks wrong — while curl and OpenSSL on Linux, Go, Java, Python and Android, which do none of that, fail outright. That is the entire anatomy of "it works in my browser but the API client gets a TLS error". Reading the sent chain correctly is harder than it sounds, and this is the part other checkers get wrong: ask a normal TLS client what it saw and it describes the chain it BUILT, root and all, including the certificates it supplied from its own trust store. Chainsaw makes a second handshake that trusts nothing, so what comes back can only be what the server actually put on the wire — which is also how it can tell you that the server is sending its own root, bytes every client already has and nobody reads. Trust, hostname coverage and the expiry date stay three separate answers rather than one green badge, because a perfectly chained certificate that expired yesterday is not a hostname problem and a valid certificate for the wrong name is not an expiry problem. It reports the date the chain really dies, which is the earliest expiry in it and not always the leaf — an intermediate that goes first is invisible to monitoring that watches only the leaf. It matches the hostname against the subjectAltName list with the wildcard rules clients actually enforce (one label, never the bare domain, never a partial label) and says so out loud when a name lives only in the Common Name, which no client has read since 2017. And it hands back the protocol, cipher, key exchange, ALPN, OCSP stapling, key type, signature algorithm, serial and SHA-256 fingerprint of every certificate, the full PEM chain, the corrected chain you should be serving, and the openssl command that reproduces the whole thing. Every result has a shareable link, so the person who owns the misconfiguration can see it too.',
  },
  {
    slug: 'flowmap',
    title: 'Flowmap',
    description: 'Paste an outline or a mermaid flowchart and it draws itself, then rearrange by hand. Share the whole board as a link.',
    status: 'live',
    seoTitle: 'Mind Map & Flowchart Maker from Text — Flowmap',
    metaDescription: 'Turn an indented outline or mermaid flowchart into a diagram instantly, then drag it into shape. Export Mermaid or PNG, or share the board as a single link.',
    keywords: 'mind map maker, text to diagram, mermaid editor, outline to mind map, flowchart from text, node graph editor, ideation canvas, concept map tool',
    intro: 'A canvas for thinking on. Paste an indented outline or a mermaid flowchart and it lays itself out; then add, connect and drag nodes into the shape you actually meant. Three layouts, a searchable node list, and export as Mermaid, PNG, or a link that carries the whole board.',
  },
  {
    slug: 'token-bench',
    title: 'Token Bench',
    description: 'Verify a JWT signature against a JWK, JWKS or HMAC secret — and when it fails, find out why.',
    status: 'live',
    seoTitle: 'JWT Verifier — Check a JWT Signature and See Why It Failed',
    metaDescription: 'Verify a JWT signature against a JWK, JWKS or HMAC secret in your browser; the key never leaves it. If it fails, see why: wrong alg, stale kid, encoded secret.',
    keywords: 'jwt verifier, verify jwt signature, jwt decoder, jwk, jwks, hs256, rs256, es256, invalid signature, jwt signature validation, alg none attack, algorithm confusion, ecdsa der signature, kid rotation',
    intro: 'Paste a JWT to read its header, payload and claims. Paste a key — an HMAC secret, a JWK, or a whole JWKS — to find out whether the signature actually holds. HS, RS, PS and ES algorithms, checked with the browser\'s own Web Crypto, and the right key resolved out of a JWKS by the token\'s kid. Then the part every other JWT tool leaves to you: when the signature does not verify, it says why. Not by guessing — it takes each hypothesis, changes that one thing, re-runs the check, and only reports a cause it watched start verifying. It will tell you that the token was re-encoded in transit and the signature covers the exact characters it no longer has; that your secret works base64- or hex-decoded, which is a different key from the literal string and a decision your library makes rather than the token; that the token is signed HS512 while you are checking HS256; that the ECDSA signature is ASN.1 DER, the form OpenSSL, Go and most Java signers emit and RFC 7518 forbids, when it wants a fixed-width r and s; or that the signature is perfectly good and the JWKS simply was not searched to the key that made it, which is what a key rotation looks like from the outside. It also names algorithm confusion out loud: a token claiming HMAC while you hold a public key is a forgery anyone who can read your JWKS could have written, and if HMAC-ing with that key reproduces the signature it says so. When no hypothesis holds it says that too, because refusing to invent a reason is the whole point. Nothing is uploaded.',
  },
  {
    slug: 'json-tidy',
    title: 'JSON Tidy',
    description: 'Format, validate, repair, search, compare & convert JSON to YAML, CSV, or XML.',
    status: 'live',
    seoTitle: 'JSON Formatter, Repair & Viewer — JSON Tidy',
    metaDescription: 'Format, validate, repair and compare JSON in your browser. Fix trailing commas, bad quotes and comments, view a tree, convert to YAML/CSV/XML. No upload.',
    keywords: 'json formatter, json repair, repair json, fix json, json fixer, json cleaner, jsonlint, json viewer, json tree viewer, json tree view, search json, filter json, json search, collapsible json, json validator, json minifier, json compare, json diff, compare json, json diff online, json difference, json compare tool, json to yaml, json to csv, json to xml, json converter, pretty print json, format json online, json beautifier, sort json keys',
    intro: 'A fast, client-side JSON workbench with a two-pane layout: edit JSON on the left and see the result on the right. Format it with your choice of 2-, 3-, or 4-space or tab indentation, optionally sorting object keys for clean diffs; minify it to the smallest valid payload; stringify it to an escaped one-liner; or convert it straight to YAML, CSV, or XML. Pasted something broken? Hit Repair to fix the JSON people actually paste — single or smart quotes, unquoted keys, trailing and missing commas, // and /* */ comments, Python or JavaScript literals like True, False, None and undefined, a leading +, and even unclosed brackets — then review the fixed result and apply it to your input in one click. Switch the output to an interactive tree viewer to drill into nested objects and arrays — expand and collapse any node, see how many keys or items each holds, and click a key to copy its path. Search the tree to highlight every matching key or value: matches are counted, their parent nodes auto-expand so nothing stays hidden, and you can step between hits with the arrows or Enter and Shift+Enter. Flip to Compare mode to diff two JSON documents side by side: every difference is listed by its path and colour-coded as added, removed, or changed, with running counts, next/previous stepping, and one-click copy of the whole diff. Validation runs live as you type — a status line tells you whether the JSON is valid and, when it is not, points to the exact line and column of the error with a caret-marked excerpt. Load a .json file, turn on auto-format to beautify as you type, then copy or download the output in one click. Your last input, view, and settings are remembered in your browser, and everything runs locally with nothing uploaded.',
  },
  {
    slug: 'list-forge',
    title: 'List Forge',
    description: 'Convert a column to a comma-separated list — and back again.',
    status: 'live',
    seoTitle: 'List to Comma Separated String Converter — List Forge',
    metaDescription: 'Convert a list to a comma separated string online, or turn a comma separated list back into a column. Add quotes, remove duplicates and sort. No upload.',
    keywords: 'column to comma separated list, comma separator, list to csv, convert column to csv, csv to list, comma separated list generator, delimiter converter, semicolon separated list, pipe separated list, remove duplicates from list, sort list online, add quotes to list, excel column to comma separated',
    intro: 'Paste a list with one item per line and get a comma separated string. Paste a comma separated string and get a column list back. It all runs in your browser.',
    seoContent: `## What it does

List Forge turns a column of items, one per line, into a comma separated string, and turns a delimited list back into a column. It is useful for pasting a spreadsheet column into a SQL query, a code array or a CSV row.

## How to convert a list

1. Paste your list into the left box, one item per line. To go the other way, paste the comma separated list into the right box instead.
2. Open Settings and choose the separator: comma, comma and space, semicolon, pipe, space, tab, new line or your own. You can also wrap each item in quotes, trim spaces, remove duplicates and sort.
3. Copy the result, or download it as a .csv or .txt file.

## Good to know

The box you type in is the source, and the other box is rebuilt from it. When you turn a list back into a column, a separator inside quotes does not split that item, so "Paris, France" stays as one item. Your lists stay in your browser and are never uploaded.`,
  },
  {
    slug: 'epoch-wizard',
    title: 'Epoch Wizard',
    heading: 'Epoch Wizard: Epoch Converter',
    description: 'Convert Unix / epoch timestamps to human dates and back.',
    status: 'live',
    seoTitle: 'Epoch Converter — Current Unix Timestamp',
    metaDescription: 'Free epoch converter. See the current epoch time in seconds and milliseconds, turn a Unix timestamp into a date, or a date into a timestamp.',
    keywords: 'unix timestamp converter, epoch converter, epoch time, unix time converter, timestamp to date, date to timestamp, epoch to human date, unix epoch, milliseconds to date, convert timestamp, current unix timestamp, epoch clock, utc timestamp, iso 8601 converter, seconds to duration, unix time now',
    intro: 'Epoch converter and current Unix timestamp. See the current epoch time in seconds and milliseconds, turn a timestamp into a date, or a date into a timestamp. It runs in your browser and nothing is uploaded.',
    seoContent: `## What is epoch time?

Epoch time, also called Unix time or a Unix timestamp, is the number of seconds since 1 January 1970, 00:00:00 UTC. It is a single number, so it means the same moment in every time zone.

## Seconds or milliseconds?

Count the digits. A 10-digit number is in seconds, like 1763200000. A 13-digit number is in milliseconds. JavaScript and Java use milliseconds. Most Unix tools, databases and Python's time.time() use seconds. Paste either one and the converter works out which it is.

## How to convert a timestamp

1. Paste the timestamp into the box.
2. Read the date in your local time and in UTC.
3. To go the other way, type a date and read the epoch in seconds and milliseconds.

## The year 2038

Systems that keep epoch seconds in a signed 32-bit number run out on 19 January 2038 at 03:14:07 UTC. Systems with 64-bit time are fine.`,
  },
  {
    slug: 'chroma-lab',
    title: 'Chroma Lab',
    description: 'Convert colours between HEX, RGB, HSL, HSV & CMYK — and check WCAG contrast.',
    status: 'live',
    seoTitle: 'Color Converter & Contrast Checker — Chroma Lab',
    metaDescription: 'Convert HEX, RGB, HSL, HSV and CMYK, pick colour harmonies, and check WCAG contrast ratios with a live preview. Runs in your browser.',
    keywords: 'color converter, colour converter, hex to rgb, rgb to hex, hex to hsl, rgb to hsl, hsl to rgb, hex to cmyk, color code converter, wcag contrast checker, color contrast checker, contrast ratio, accessibility contrast, aa aaa contrast, color harmonies, complementary color, color picker, hsv converter, cmyk converter',
    intro: 'A colour workbench with two halves that runs entirely in your browser. On top, a converter: pick a colour or type it as HEX, and its RGB, HSL, HSV and CMYK values all stay in sync — edit any field and the rest update, without the value ever being rewritten under your cursor. An alpha slider handles transparency, every format is one click to copy, and a strip of harmonies (complementary, analogous, triadic) plus a seven-step tint-to-shade scale are all clickable to load. Below, a WCAG contrast checker: choose a text colour and a background, see a live sample rendered at normal, large and display sizes, and read the exact contrast ratio with pass/fail badges for AA and AAA at each text size and for non-text UI components — swap the pair with one button, or pull the converter colour straight in. Press R for a random colour and S to swap the contrast pair. Your colours are remembered in your browser, and nothing is uploaded.',
  },
  {
    slug: 'codec-forge',
    title: 'Codec Forge',
    description: 'Encode & decode Base64 and URLs, and pull query strings apart.',
    status: 'live',
    seoTitle: 'Base64 & URL Encoder/Decoder — Codec Forge',
    metaDescription: 'Encode and decode Base64 and URLs, parse query strings, and handle files locally. Fast browser tool, no signup and no upload.',
    keywords: 'base64 encode, base64 decode, base64 encoder, base64 decoder, url encode, url decode, percent encoding, encodeuricomponent, url safe base64, base64 to image, image to base64, file to base64, data uri generator, query string parser, parse query string, url parameter decoder, base64 online, url encoder online',
    intro: 'A Base64 and URL workbench with three tabs, all running entirely in your browser. On the Base64 tab, two live panes stay in sync — type text on the left to encode, or paste Base64 on the right to decode — with a standard or URL-safe alphabet, optional MIME line-wrapping, and a forgiving decoder that shrugs off whitespace, missing padding, and either alphabet. Text is treated as UTF-8, so accents and emoji round-trip cleanly. Drop in any file to Base64-encode it locally (images get a live preview and you get a ready-made data URI), or turn Base64 back into a downloadable file. The URL tab encodes with encodeURIComponent for single values or encodeURI for a whole address, and decodes without breaking on a stray percent sign, with an optional toggle to read + as a space the way HTML forms do. The Query string tab splits a URL or query string into decoded key = value pairs — repeated keys preserved, + read as space — shown as an editable list and a copyable table, and edits rebuild a properly encoded query string. Everything is copy-first (Ctrl/Cmd + Enter copies the current output), keyboard-friendly, and remembered in your browser; nothing is ever uploaded.',
  },
  {
    slug: 'hash-smith',
    title: 'Hash Smith',
    description: 'Hash text or files with SHA-256/1/384/512 & HMAC, and generate UUIDs.',
    status: 'live',
    seoTitle: 'SHA-256 Hash Generator & UUID Generator — Hash Smith',
    metaDescription: 'Free SHA-256, SHA-1, SHA-384 and SHA-512 hash generator with HMAC and file checksums, plus a v4 and v7 UUID generator. Runs in your browser, no upload.',
    keywords: 'sha256 hash, sha-256 generator, sha1 hash, sha512 hash, sha384, hash generator, online hash, hmac generator, hmac sha256, checksum calculator, verify checksum, file hash, file checksum, md5 alternative, uuid generator, guid generator, uuid v4, uuid v7, generate uuid, random uuid, base64 hash, crypto subtle',
    intro: 'Generate a SHA-256 hash (or SHA-1, SHA-384, SHA-512, HMAC) from text or a file, and create UUIDs. It all runs in your browser and nothing is uploaded.',
    seoContent: `## What it does

Hash Smith makes SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or a file, signs text with a secret key as an HMAC, and generates UUIDs. A hash is a short fingerprint of your data: the same input always gives the same hash.

## How to use it

1. To hash text, open the Text tab, type or paste, and read the four hashes. Show them as hex or Base64 and copy the one you need.
2. To check a download, open the File tab, pick the file, and paste the checksum the publisher gave you. The matching row lights up.
3. For a UUID, open the UUID tab, choose v4 (random) or v7 (time-ordered), pick how many, and press Generate.

## A hash is not a UUID

A SHA-256 hash is 256 bits long and a UUID is 128 bits, and this tool does not turn one into the other. Use the UUID tab to make a new UUID, and the Text tab to hash.`,
  },
  {
    slug: 'cron-whisperer',
    title: 'Cron Whisperer',
    description: 'Explain a whole crontab, or one expression, in plain English — next runs in any zone, and every daylight-saving trap.',
    status: 'live',
    seoTitle: 'Crontab & Cron Explainer with DST — Cron Whisperer',
    metaDescription: 'Read a cron expression or a whole crontab in plain English, see the next runs in any time zone, and find the runs daylight saving skips or repeats.',
    keywords: 'cron expression explainer, crontab explainer, cron parser, cron schedule, cron to english, explain cron, cron expression, crontab guru, cron next run, cron schedule preview, cron timezone, cron dst, cron daylight saving, cron skipped run, cron ran twice, crontab timezone, cron utc, cron generator, cron builder, cron syntax, cron every 5 minutes, cron weekday, cron nickname, cron seconds, quartz cron, node-cron, cron validator, crontab reader, read a crontab, crontab parser, parse crontab file, cron_tz, cron_tz vs tz, crontab timezone variable, etc cron.d, system crontab, cron user column, cron percent sign, cron percent stdin, crontab comment, cron jobs at the same time, cron job overlap',
    intro: 'A cron expression explainer that runs entirely in your browser and is honest about time zones. Type or paste a crontab schedule and read it back in plain English — in the same phrasing crontab.guru uses, like “At 22:00 on every day-of-week from Monday through Friday.” — then see the next run times computed in whichever time zone the job actually runs in. Not just this browser and UTC: any IANA zone, picked from your own machine’s copy of the tz database, so you can check a crontab on a server in America/New_York while sitting in Asia/Kolkata. Then comes the part every other cron explainer skips. A crontab line names a wall clock, not a moment, and twice a year those stop being the same thing: when the clocks go forward an hour of readings never happens, and when they go back an hour of readings happens twice. Cron Whisperer marks every affected run in the list, and a daylight-saving card spells out each upcoming change in your chosen zone — what the clocks do, which of your runs land inside the missing or repeated hour, and what cron does about them. It applies the real rule from man 8 cron, the one almost nobody knows: a job counts as running “at a particular time” only when neither the hour nor the minute field contains a *, and only those jobs get made up after a forward jump or held to a single run after a backward one. Everything else follows the new wall clock, which is why a step schedule quietly loses two runs every spring. It understands the full standard 5-field syntax: any value (*), single numbers, lists (1,15,30), ranges (9-17), and steps (*/5, 0-30/10), plus month and weekday names (JAN–DEC and SUN–SAT, with both 0 and 7 meaning Sunday). Shorthand @nicknames — @yearly, @monthly, @weekly, @daily, @hourly and @reboot — are expanded and explained, and a 6-field expression is read with a leading seconds field the way Quartz and node-cron do. A field-by-field breakdown shows each field’s raw token and the exact values it expands to, a frequency line tells you how often the job fires, and one click loads any of the common examples. It also flags the classic day-of-month / day-of-week gotcha — when both are set, cron runs when either matches. Paste more than one line and it stops reading an expression and starts reading a crontab — the loop the tool was missing, because nobody debugs one cron line, they debug a crontab. Comments, blank lines and NAME=value assignments are recognised the way cron itself recognises them, and every entry is previewed together: the schedule in plain English, the command cron would really run, and its own next run. A CRON_TZ= or TZ= line applies to the entries below it and stays in force until it is reassigned, so each entry is resolved on the clock that line puts it on — the entry above the assignment is not in that zone, which is the most common way a crontab gets misread. TZ= is flagged rather than trusted, because implementations disagree about whether it moves the schedule or only sets the job’s environment. One merged timeline then shows what fires next across the whole file, in order, marking the instants where more than one job starts at once — the usual reason a box stalls on the hour — and the daylight-saving panel names the lines that break at the next clock change instead of making you check them one at a time. It also reads what cron reads: a # opens a comment only at the start of a line, so a trailing one is part of the command, and an unescaped % ends the command and sends the rest to the job on standard input, which is why date +%Y%m%d in a crontab does not do what it looks like. Files from /etc/cron.d with a user column are read that way on request. Copy the expression, the description, the next-run list or the merged timeline in one click, or copy a link that carries the whole crontab and the zone to a colleague in the URL fragment — which browsers never send to a server. Your last expression and preferences are remembered on your device, and nothing is ever uploaded.',
  },
  {
    slug: 'regex-lab',
    title: 'Regex Lab',
    description: 'Test a regular expression live — highlight matches, inspect capture groups, and preview a replace.',
    status: 'live',
    seoTitle: 'JavaScript Regex Tester — Regex Lab',
    metaDescription: 'Test JavaScript regex live, highlight matches, inspect capture groups and preview replacements. Includes examples and a quick reference.',
    keywords: 'regex tester, regular expression tester, regex online, test regex, regex match, regex101 alternative, regexr alternative, regex replace, regex capture groups, named groups, regex flags, javascript regex, regex highlighter, regex cheat sheet, regex examples, regex validator, pattern matcher, regex substitution, regex playground',
    intro: 'A live regular-expression tester that runs entirely in your browser on the native JavaScript (ECMAScript) engine, so what you see is exactly how the pattern behaves in JavaScript. Type a pattern between the slashes and every match lights up in the test string as you type, with alternating tints so back-to-back matches stay distinct and zero-width matches shown as a caret. Toggle the flags as chips — g to find every match, i to ignore case, m so ^ and $ hit each line break, s so . also matches newlines, u for full Unicode, y for a sticky anchor — and read a live status line telling you whether the pattern is valid and how many matches it found. The match list shows every match with its start–end position and every capture group, numbered and, when you use (?<name>…), labelled by name. Switch to the Replace tab to preview a full find-and-replace with $1–$9, $<name>, $& and the $` / $\' before-and-after tokens, along with a live replacement count. There is a built-in quick-reference cheat-sheet of character classes, anchors, quantifiers, groups, lookaround and escapes, plus clickable example patterns — email, URL, IPv4, hex colour, ISO dates with named groups, duplicate words with a backreference, and more — each loaded with sample text. Copy the raw pattern, the /regex/flags literal, the matches, the replaced text, or a ready-to-paste JavaScript snippet in one click. Press C to clear the pattern, or Ctrl/⌘ + Enter to copy the literal; your pattern, flags, text and settings are remembered on this device and never uploaded.',
  },
  {
    slug: 'driftfield',
    title: 'Driftfield',
    description: 'A generative art studio: nine seeded pattern engines plus six live simulations, exported as PNG or looping GIF.',
    status: 'live',
    seoTitle: 'Generative Art & Wallpaper Generator — Driftfield',
    metaDescription: 'Create seeded wallpapers, patterns and looping GIFs in your browser, or run six live simulations — flow fields, boids, reaction-diffusion, L-systems and more.',
    keywords: 'wallpaper generator, gif generator, animated wallpaper maker, pattern generator, generative art, seeded art, procedural art, flow field, harmonograph, topographic pattern, truchet tiles, png wallpaper generator, reaction diffusion, boids simulation, l-system generator',
    intro: 'A browser-based generative art studio for stills and loops. Choose from Aurora, Waves, Topographic, Truchet, Terrazzo, Flow Field, Harmonograph, Mosaic, or Constellation; pick a device size and palette; then tune density, detail, and grain. Every result is driven by a seed, so the same settings reproduce the same piece. Export a full-resolution PNG or a compact two-second animated GIF, entirely in your browser with nothing uploaded. Six live simulations sit alongside the studio, each on its own page.',
  },
  {
    slug: 'draftboard',
    title: 'Draftboard',
    description: 'Markdown editor with live preview, a structure map of the document, and multi-format export.',
    status: 'live',
    seoTitle: 'Markdown Editor with Live Preview & Mind Map — Draftboard',
    metaDescription: 'Write Markdown with a live preview and see your document as a mind map of its own headings — click a node to jump there. Export to MD, TXT, PDF or image.',
    keywords: 'markdown editor, markdown preview, markdown to pdf, online markdown editor, markdown export, live markdown preview, markdown mind map, document outline map, markdown structure view',
    intro: 'A browser-based markdown editor with real-time preview. Write in markdown on the left, see the formatted result on the right — or switch to Map and see the document as a tree of its own headings, where clicking a node jumps you straight to that section. Export as PDF, PNG image, raw markdown, or plain text, all locally with no server uploads.',
  },
  {
    slug: 'audio-transcriber',
    title: 'Audio Transcriber',
    description: 'Real-time speech-to-text using your browser microphone.',
    status: 'disabled',
    seoTitle: 'Browser Speech-to-Text — Audio Transcriber',
    metaDescription: 'Transcribe speech in your browser with the microphone and copy or download the text. No upload and no API key.',
    keywords: 'speech to text, audio transcription, browser transcription, web speech api, voice to text, real-time transcription',
    intro: 'Real-time speech-to-text transcription that runs entirely in your browser. Click the mic, speak, and watch your words appear. Supports multiple languages and lets you copy or download the transcript as a text file.',
  },
]
