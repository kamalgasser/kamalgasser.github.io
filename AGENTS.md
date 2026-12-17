# Updating Kamal Gasser’s academic website

Work in this Jekyll repository. The public site is served from the domain root. Use GitHub Pages-supported Liquid, Markdown and plugins, and use the `relative_url` filter for internal paths. Run the local preview and get Kamal’s review before pushing a redesign to production.

## Content

| File in `_data/` | Contents |
| --- | --- |
| `profile.yml` | Affiliation, supervisors, contact, interests and education |
| `activities.yml` | Conferences, talks, posters, seminars, attendance and courses taken |
| `publications.yml` | One record per paper, including all public versions |
| `projects.yml` | Research summaries and links to publication IDs |
| `software.yml` | Packages, public repositories and reproducibility workflows |
| `teaching.yml` | Courses taught or tutored |
| `navigation.yml` | Menu order, labels and routes |

Use a stable, unique ID for cross-references. Edit a record once. The home feed, subject pages and HTML CV reuse these records. Keep record IDs and meaningful routes stable so older links still work. Add sections to navigation when they contain verified material.

For a new activity, follow a neighbouring entry. Supply the contribution type, event, location and a quoted ISO date. Use the presentation day if known, otherwise the first meeting day and a `display_date` range. Add the exact title and authors when documented. Use `featured: true` for presentations or publications that belong in the recent-activity feed. A future programme entry uses `scheduled: true`. Confirm delivery before removing that flag. Leave the date field absent when no date is established.

For a preprint, check the title page, its dated public record, authors in byline order, arXiv identifier and institutional link. Keep a working paper and its arXiv version in one entry. Verify a journal citation against the publisher before changing the status. Distinguish attending a short course from teaching and an organised-session talk from a documented invitation.

In `teaching.yml`, add each course to the catalogue once and reference it from the assignments for each academic year. Use a separate edition when the official title changes.

## Evidence and public files

Private evidence lives in the sibling `../source_materials/` directory, outside the repository. Inspect archives in a temporary directory, including nested archives. Reject absolute paths, parent traversal and symlinks. Cross-check dates and roles against title pages, presenter records and public programmes. Certificates and administrative documents are evidence only. Keep them, working manuscripts, notes and unapproved posters or slides outside the repository and generated site. Link to the public preprint, programme or repository when available. For an approved slide deck or poster, put the audience-facing PDF in `files/presentations/` and set `material` on its matching activity. Confirm the event and version before reusing a PDF across meetings.

The two small research illustrations are schematics. Newsreader is bundled under the SIL Open Font License in `assets/fonts/`.

## Build and review

1. Run `bundle install` and `bundle exec jekyll build`. Preview with `bundle exec jekyll serve --host 127.0.0.1`.
2. Read the rendered pages against the source records. Check links and anchors, navigation by keyboard, narrow phone widths and the desktop layout. Look in `_site/` for stray source files or template content.
3. When CV records change, open `/cv/` locally and print to PDF using A4, 100% scale, and browser headers and footers off. Save as `files/kamal-gasser-cv.pdf`, rebuild, and open the download. The print stylesheet produces the public CV from the same records as the HTML.
4. Review the Git diff, keeping source evidence and the generated `_site/` out of commits.
