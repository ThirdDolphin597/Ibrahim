from html.parser import HTMLParser
import unittest
from unittest.mock import patch

import app as app_module
from app import app


class LinkParser(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = []
        self.images = []
        self.scripts = []
        self.text = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.links.append(dict(attrs))
        elif tag == 'img':
            self.images.append(dict(attrs))
        elif tag == 'script':
            self.scripts.append(dict(attrs))

    def handle_data(self, data):
        if data.strip():
            self.text.append(data.strip())


class PhotographyTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_pages_link_to_local_gallery(self):
        for path in ['/', '/about', '/blog', '/blog-post']:
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                page = LinkParser(response.get_data(as_text=True))
                links = [
                    link for link in page.links
                    if link.get('href') == '/photography'
                ]
                self.assertEqual(len(links), 1)
                self.assertNotIn('target', links[0])

    def test_empty_gallery_and_unknown_album(self):
        with patch.object(app_module, 'photography_data', {'sections': {}, 'albums': {}}):
            response = self.client.get('/photography')
            self.assertEqual(response.status_code, 200)
            html = response.get_data(as_text=True)
            self.assertNotIn('The next collection is on its way.', html)
            self.assertEqual(LinkParser(html).images, [])
            self.assertNotIn('photoswipe.min.js', html)
        for path in ['/photography/unknown',
                     '/photography/boston/download/0']:
            with self.subTest(path=path):
                self.assertEqual(self.client.get(path).status_code, 404)

    def test_remote_album_uses_previews_and_direct_viewer_links(self):
        photos = [{
            'preview': f'https://example.blob.core.windows.net/photos/preview-{i}.jpg',
            'display': f'https://example.blob.core.windows.net/photos/view-{i}.jpg',
            'original': f'https://example.blob.core.windows.net/photos/original-{i}.jpg',
            'alt': f'River view {i}',
            'width': 2400,
            'height': 1600
        } for i in range(2)]
        data = {
            'sections': {'places': 'Places'},
            'albums': {'river': {
                'title': 'River', 'section': 'places', 'description': 'Beside the water.',
                'location': 'Boston', 'cover_index': 1, 'photos': photos
            }}
        }
        with patch.object(app_module, 'photography_data', data):
            overview = self.client.get('/photography')
            self.assertEqual(overview.status_code, 200)
            page = LinkParser(overview.get_data(as_text=True))
            self.assertEqual([image['src'] for image in page.images], [photos[1]['preview']])
            self.assertNotIn(photos[0]['display'], overview.get_data(as_text=True))
            self.assertTrue(any(link.get('href') == '/photography/river' for link in page.links))
            self.assertFalse(any('photoswipe' in script.get('src', '') for script in page.scripts))
            self.assertNotIn('Boston', page.text)
            self.assertNotIn('Places, people, and the details in between.', page.text)
            self.assertNotIn('Explore the collections', page.text)
            self.assertIn('<h1>Photography</h1>', overview.get_data(as_text=True))
            response = self.client.get('/photography/river')
            self.assertEqual(response.status_code, 200)
            page = LinkParser(response.get_data(as_text=True))
            self.assertEqual([image['src'] for image in page.images], [photo['preview'] for photo in photos])
            self.assertEqual([image['loading'] for image in page.images], ['eager', 'lazy'])
            self.assertEqual([image['alt'] for image in page.images], [photo['alt'] for photo in photos])
            self.assertNotIn('Beside the water.', page.text)
            self.assertNotIn(photos[0]['alt'], page.text)
            viewer_links = [link for link in page.links if link.get('class') == 'photo-item']
            self.assertEqual([link['href'] for link in viewer_links], [photo['display'] for photo in photos])
            self.assertEqual(viewer_links[0]['data-original-url'], photos[0]['original'])
            self.assertEqual(viewer_links[0]['data-pswp-width'], '2400')
            self.assertTrue(any('photography.js' in script.get('src', '') for script in page.scripts))
            data['albums']['river']['photos'] = []
            response = self.client.get('/photography/river')
            self.assertEqual(response.status_code, 200)
            self.assertIn('Photographs for this collection are on their way.', response.get_data(as_text=True))
            self.assertIn('class="visually-hidden"', response.get_data(as_text=True))

    def test_timeline_still_loads(self):
        self.assertEqual(self.client.get('/timeline').status_code, 200)

    def test_november_source_inventory_renders_one_boston_album(self):
        overview = self.client.get('/photography')
        self.assertEqual(overview.status_code, 200)
        html = overview.get_data(as_text=True)
        self.assertIn('id="section-boston">Boston</h2>', html)
        self.assertIn('<h3>November</h3>', html)
        page = LinkParser(html)
        self.assertEqual([link['href'] for link in page.links if link.get('class', '').startswith('photo-album')],
                         ['/photography/november'])
        self.assertEqual(len(page.images), 1)
        self.assertEqual(page.images[0]['src'], '/static/images/photography/november-previews/IMG_9419.webp')
        response = self.client.get('/photography/november')
        self.assertEqual(response.status_code, 200)
        page = LinkParser(response.get_data(as_text=True))
        self.assertEqual(len(page.images), 54)
        originals = [link['href'] for link in page.links if 'data-download-url' in link]
        for image, original in zip(page.images, originals):
            name = original.rsplit('/', 1)[1].removesuffix('.png')
            self.assertEqual(image['src'], f'/static/images/photography/november-previews/{name}.webp')
            with self.client.get(image['src']) as preview:
                self.assertEqual(preview.mimetype, 'image/webp')
                self.assertEqual(preview.status_code, 200)
        self.assertTrue(all(int(image['width']) > 0 and int(image['height']) > 0 for image in page.images))
        self.assertTrue(any('photoswipe' in script.get('src', '') for script in page.scripts))
        self.assertEqual([link['data-download-url'] for link in page.links if 'data-download-url' in link],
                         [f'/photography/november/download/{i}' for i in range(54)])
        self.assertTrue(any('masonry' in script.get('src', '') for script in page.scripts))


if __name__ == '__main__':
    unittest.main()
