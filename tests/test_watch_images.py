import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from PIL import Image

from tools.watch_images import convert


class ImageImportTests(unittest.TestCase):
    def test_successful_import_replaces_dropped_copy(self):
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "photo.png"
            Image.new("RGBA", (12, 9)).save(source)
            convert(source)
            self.assertFalse(source.exists())
            with Image.open(source.with_suffix(".webp")) as result:
                result.load()
                self.assertEqual((result.format, result.size), ("WEBP", (12, 9)))

    def test_failed_publish_and_name_collision_keep_source(self):
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "photo.jpg"
            Image.new("RGB", (8, 6)).save(source)
            original = source.read_bytes()
            with patch("tools.watch_images.os.link", side_effect=OSError("cannot publish")):
                with self.assertRaises(OSError):
                    convert(source)
            self.assertEqual(list(source.parent.iterdir()), [source])
            target = source.with_suffix(".webp")
            Image.new("RGB", (6, 8)).save(target)
            existing = target.read_bytes()
            convert(source)
            self.assertEqual(source.read_bytes(), original)
            self.assertEqual(target.read_bytes(), existing)
