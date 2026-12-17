# Kamal Gasser’s academic website

A personal research site built with Jekyll for GitHub Pages. Academic records live in `_data/`. Pages and shared templates render those records into the research pages, home page and CV.

## Local review

With Ruby and Bundler installed, run these commands from the repository root.

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Open [the local site](http://127.0.0.1:4000/). Use `bundle exec jekyll build` for a static build in `_site/`.

See [AGENTS.md](AGENTS.md) for content conventions, source handling, figure attribution and updating the downloadable CV.
