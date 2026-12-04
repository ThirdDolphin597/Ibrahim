from html.parser import HTMLParser
import unittest

from app import app


class LinkParser(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.links.append(dict(attrs))


class PhotographyTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_pages_link_to_original_external_gallery(self):
        for path in ['/', '/about', '/blog', '/blog-post']:
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                page = LinkParser(response.get_data(as_text=True))
                links = [
                    link for link in page.links
                    if link.get('href') == 'https://ibrahimphotography.pixieset.com/'
                ]
                self.assertEqual(len(links), 1)
                self.assertEqual(links[0].get('target'), '_blank')
                self.assertNotIn('/photography', [link.get('href') for link in page.links])

    def test_local_gallery_routes_are_removed(self):
        for path in ['/photography', '/photography/boston',
                     '/photography/boston/download/0']:
            with self.subTest(path=path):
                self.assertEqual(self.client.get(path).status_code, 404)

    def test_timeline_still_loads(self):
        self.assertEqual(self.client.get('/timeline').status_code, 200)


if __name__ == '__main__':
    unittest.main()
