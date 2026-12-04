# Ibrahim
code for https://ibrahimazeemi.com/

## Photography

The Photography navigation link opens https://ibrahimphotography.pixieset.com/
in a new tab, as it did before the local gallery was added. The Flask app
does not define local photography album or download routes. Existing gallery
assets are retained but are not used by the app.

Run the photography regression checks with `python -m unittest discover -s tests`.

## Adding a blog post

Add the article as an HTML fragment in `static/blog/post-<id>.html`, then add
its metadata to `static/js/blogPosts.js` with a unique ID and the matching
`contentFile`. Image paths in metadata are relative to `static`.
Posts are sorted newest first using `dateSort`; the newest post is featured
automatically on `/blog`. Individual posts use `/blog-post?id=<id>`.
