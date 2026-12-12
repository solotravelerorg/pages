# pages.solotraveler.org

Jekyll static site for **Solo Traveler Pages** (`pages.solotraveler.org`), matching the visual identity and circular brand emblem of `www.solotraveler.org`, `trips.solotraveler.org`, `tools.solotraveler.org`, and `knowledge.solotraveler.org`.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

## Structure

- `_pages/`: Evergreen landing pages (`/p/:name/`) for destination briefs, first-time solo launchpads, river cruises, and 50+ solo travel.
- `_data/collections.json`: Curated collection definitions.
- `collections/` & `destinations/`: Dedicated browse pages.
- `api/v1/pages.json`: Structured JSON endpoint for cross-subdomain integration.
