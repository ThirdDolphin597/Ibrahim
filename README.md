# Ibrahim
code for https://ibrahimazeemi.com/

## Local preview

From this directory, run:

```powershell
python -m flask --app app run --no-reload --host 127.0.0.1 --port 5057
```

Open http://127.0.0.1:5057/photography. Using `python -m flask` works even
when the standalone `flask` command is not on PATH. If a port is already
occupied, use another port rather than stopping an unrelated process.
Directly running `python app.py` uses port 5000 with Flask's automatic
reloader disabled, so it does not spawn a second server under VS Code's
Python debugger. Stop and restart an existing debug session after changing
the startup settings. Restart the server manually after editing Python or
gallery data; template and static changes are visible on a browser refresh.
With the parent `IbrahimWebsite` folder open in VS Code, select
**Flask: local preview** in Run and Debug, then press F5. This configuration
uses port 5000 with Flask's debugger and reloader disabled; VS Code handles
debugging instead. If VS Code pauses on `SystemExit: 3` from an old Flask
reloader, stop that debug session before launching the new configuration.

## Photography

The Photography navigation link opens `/photography`. The gallery uses
grouped square album covers in a three-column desktop grid, the site's Inter
font, responsive grids, and a PhotoSwipe
viewer. Album titles and category headings remain visible; descriptive captions
are omitted. Image alt text is retained for accessibility.
No placeholder message is displayed beneath the main Photography heading.
The overview has a large Photography heading above the categories, without
descriptive text. Album titles sit over a
dark gradient at the bottom-left of their cover images. Tablet and mobile
layouts use two columns and one column respectively.
The November album points to the supplied Azure photographs; old image assets
are retained but are not included in the gallery.

Album data lives in `static/data/photography.json`, not in `app.py`.
The supplied Azure filenames are recorded in `static/data/photography-sources.json`.
Its ordered `photos` object maps each filename to its measured PNG `[width, height]`.
Combine its `base_url` with each filename to obtain the original image URL.
This source inventory contains no credentials. An album's `source` field
can reference this file to populate its photographs in the supplied order.
The November album under Boston uses all 54 supplied filenames, with
IMG_9419 as its cover. Its `preview_base` points to local WebP previews (800px
maximum long edge, quality 78, no embedded metadata). When adding a source
photo, export its preview with the same filename stem and a `.webp` extension.
PhotoSwipe uses the verified original dimensions for zoom and display.
Album images retain their natural portrait or landscape proportions after
loading. Masonry places each photograph in the shortest available column;
temporary square placeholders keep unavailable images from collapsing.
This does not compress the source PNGs. Unavailable images display an error;
the gallery never embeds temporary Azure access tokens.
For example (replace the example URLs with public Azure Blob image URLs):

```json
{
  "sections": {"places": "Places"},
  "albums": {
    "boston": {
      "title": "Boston",
      "section": "places",
      "photos": [{
        "preview": "https://example.blob.core.windows.net/photos/boston-001-preview.jpg",
        "display": "https://example.blob.core.windows.net/photos/boston-001.jpg",
        "alt": "Autumn trees reflected in the river.",
        "width": 2400,
        "height": 1600
      }]
    }
  }
}
```

Section and album order follows the JSON order. Album slugs must be unique,
URL-safe names; every album's `section` must exist in `sections`.
An optional zero-based `cover_index` selects the cover (default: first photo).
`width` and `height` are the viewing image's actual dimensions. Preview images
must have the same aspect ratio; optional `srcset` provides responsive previews.
An optional `original` URL links to a full-resolution copy from the viewer.
The viewer opens originals in a new tab rather than claiming a cross-origin
link will force a download.

Viewing loads images directly. The viewer's Download button streams the
selected original through Flask as an attachment using the source filename.
Downloads use the site's bandwidth; no Azure credential is required.
Use public read-only blob URLs or a public image-delivery service. Never put
Azure account keys, connection strings, or private SAS tokens in this public
data file. Azure Blob Storage alone does not automatically resize images.
Use pre-generated previews or an image transformation service for smaller
gallery downloads. Only covers load on the overview; album pages use previews,
and only the selected slide loads its full-quality viewing image.
Masonry loads on populated album pages. PhotoSwipe loads only
when an album contains photographs with verified viewing dimensions.
Unknown albums return 404; an empty album includes a screen-reader-only status.
Restart/redeploy after editing the JSON, which is loaded at app startup.

Run the photography regression checks with `python -m unittest discover -s tests`.

## Adding a blog post

Add the article as an HTML fragment in `static/blog/post-<id>.html`, then add
its metadata to `static/js/blogPosts.js` with a unique ID and the matching
`contentFile`. Image paths in metadata are relative to `static`.
Posts are sorted newest first using `dateSort`; the newest post is featured
automatically on `/blog`. Individual posts use `/blog-post?id=<id>`.
