from flask import Flask, Response, abort, render_template, request, send_from_directory
import json
import mimetypes
from pathlib import Path
from urllib.error import URLError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen

mimetypes.add_type('image/webp', '.webp')

app = Flask(__name__, 
            static_folder='static',
            template_folder='templates')

with (Path(app.static_folder) / 'data' / 'photography.json').open(encoding='utf-8') as source:
    photography_data = json.load(source)

for album in photography_data['albums'].values():
    if 'source' in album:
        with (Path(app.static_folder) / 'data' / album['source']).open(encoding='utf-8') as source:
            inventory = json.load(source)
        album['photos'] = [{
            'preview': album['preview_base'] + Path(filename).stem + '.webp',
            'display': inventory['base_url'] + filename,
            'width': width,
            'height': height,
            'alt': f"{photography_data['sections'][album['section']]}, {album['title']}: {filename}"
        } for filename, (width, height) in inventory['photos'].items()]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/blog')
def blog():
    return render_template('blog.html')

@app.route('/blog-post')
def blog_post():
    return render_template('blog-post.html')

@app.route('/photography')
def photography():
    return render_template('photography.html', **photography_data, album=None)

@app.route('/photography/<album_slug>')
def photography_album(album_slug):
    album = photography_data['albums'].get(album_slug)
    if album is None:
        abort(404)
    return render_template('photography.html', **photography_data,
                           album=album, album_slug=album_slug)

@app.route('/photography/<album_slug>/download/<int:index>')
def photography_download(album_slug, index):
    album = photography_data['albums'].get(album_slug)
    if album is None or index >= len(album['photos']):
        abort(404)
    photo = album['photos'][index]
    original = photo.get('original', photo['display'])
    if original.startswith('/static/'):
        return send_from_directory(app.static_folder, original[len('/static/'):], as_attachment=True)
    source = urlsplit(original)
    if source.scheme != 'https' or not source.hostname:
        abort(502, description='Invalid original photograph URL.')
    try:
        upstream = urlopen(Request(original, method=request.method), timeout=20)
    except (URLError, TimeoutError) as error:
        app.logger.warning('Photo download failed for %s/%s: %s', album_slug, index, type(error).__name__)
        abort(502, description='The original photograph could not be downloaded.')

    response = Response(iter(lambda: upstream.read(128 * 1024), b''),
                        content_type=upstream.headers.get_content_type())
    response.call_on_close(upstream.close)
    if 'Content-Length' in upstream.headers:
        response.content_length = int(upstream.headers['Content-Length'])
    response.headers.set('Content-Disposition', 'attachment',
                         filename=Path(unquote(source.path)).name)
    return response

@app.route('/timeline')
def timeline():
    return render_template('timeline.html')

if __name__ == '__main__':
    app.run(debug=True, use_debugger=False, use_reloader=False,
            host='127.0.0.1', port=5000)
