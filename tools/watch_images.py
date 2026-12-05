import os
import sys
import tempfile
import time
from pathlib import Path

from PIL import Image, ImageOps


IMAGE_ROOT = Path(__file__).resolve().parents[1] / "static" / "images"


def snapshot(root):
    files = {}
    for folder, directories, names in os.walk(root):
        if Path(folder) == root and "photography" in directories:
            directories.remove("photography")
        for name in names:
            path = Path(folder) / name
            if path.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
                continue
            try:
                stat = path.stat()
            except FileNotFoundError:
                continue
            files[path] = (stat.st_size, stat.st_mtime_ns)
    return files


def convert(path):
    target = path.with_suffix(".webp")
    if target.exists():
        print(f"Keeping {path.name}: {target.name} already exists.", file=sys.stderr, flush=True)
        return
    original = path.stat()
    with Image.open(path) as source:
        if getattr(source, "is_animated", False):
            print(f"Skipping animated image: {path}", file=sys.stderr, flush=True)
            return
        image = ImageOps.exif_transpose(source).convert(
            "RGBA" if source.has_transparency_data else "RGB"
        )
    image.info.clear()
    with tempfile.NamedTemporaryFile(dir=target.parent, delete=False) as temporary:
        temp_path = Path(temporary.name)
    try:
        image.save(temp_path, "WEBP", quality=85)
        with Image.open(temp_path) as check:
            check.load()
            if check.format != "WEBP" or check.size != image.size:
                raise OSError(f"WebP validation failed for {path}")
        current = path.stat()
        if not os.path.samestat(original, current) or (
            original.st_size, original.st_mtime_ns
        ) != (current.st_size, current.st_mtime_ns):
            raise OSError(f"Source changed during conversion: {path}")
        os.link(temp_path, target)  # Publish the completed file without overwriting.
        path.unlink()
    finally:
        temp_path.unlink()
    print(f"Replaced {path.name} with {target}", flush=True)


def watch(root):
    previous = snapshot(root)
    processed = previous.copy()
    print(f"Watching {root} for new JPG and PNG files.", flush=True)
    while True:
        time.sleep(1)
        current = snapshot(root)
        for path in processed.keys() - current.keys():
            del processed[path]
        for path, signature in current.items():
            if previous.get(path) == signature and processed.get(path) != signature:
                try:
                    convert(path)
                except OSError as error:
                    print(f"Could not convert {path}: {error}", file=sys.stderr, flush=True)
                processed[path] = signature
        previous = current


if __name__ == "__main__":
    watch(IMAGE_ROOT)
