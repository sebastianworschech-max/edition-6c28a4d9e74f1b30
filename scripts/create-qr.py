"""Verify the published entry URL and export a local, printable SVG."""
import argparse
import json
import re
from getpass import getpass
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlsplit
from urllib.request import urlopen

BOOK_MARKER = '<meta name="advent-songbook" content="1">'


def read_live(url):
    with urlopen(url, timeout=15) as response:
        if response.status != 200 or response.geturl() != url:
            raise ValueError("Die endgültige Adresse muss direkt erreichbar sein.")
        return response.read().decode("utf-8")


def verify(url):
    parts = urlsplit(url)
    if (
        parts.scheme != "https" or not parts.hostname
        or parts.netloc != parts.hostname or parts.query or parts.fragment
        or not re.search(r"/[a-f0-9]{48}/$", parts.path)
    ):
        raise ValueError("Erwartet wird die endgültige HTTPS-Adresse mit Zufallspfad und Schlussstrich (/).")
    if BOOK_MARKER not in read_live(url):
        raise ValueError("Unter dieser Adresse wurde kein Liederbuch erkannt.")
    songs = json.loads(read_live(url + "songs.json"))
    if not isinstance(songs, list) or not songs:
        raise ValueError("Die veröffentlichte Lieddatei enthält keine Lieder.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("qr/adventssingen.svg"))
    options = parser.parse_args()
    if options.output.suffix.lower() != ".svg":
        parser.error("Bitte eine Ausgabedatei mit der Endung .svg angeben.")

    url = getpass("Endgültige Liederbuch-Adresse: ").strip()
    try:
        verify(url)
    except URLError:
        parser.exit(1, "Die veröffentlichte Adresse oder Lieddatei konnte nicht geladen werden.\n")
    except (ValueError, TimeoutError) as error:
        parser.exit(1, f"{error}\n")

    try:
        import qrcode
        from qrcode.image.svg import SvgPathFillImage
    except ImportError:
        parser.exit(1, "Bitte das Paket qrcode wie in der README beschrieben installieren.\n")

    image = qrcode.make(url, image_factory=SvgPathFillImage, box_size=10, border=4)
    try:
        options.output.parent.mkdir(parents=True, exist_ok=True)
        with options.output.open("xb") as output:
            image.save(output)
    except FileExistsError:
        parser.exit(1, "Die Ausgabedatei existiert bereits. Bitte einen anderen Dateinamen wählen.\n")
    print(f"QR-Code gespeichert unter {options.output}")


if __name__ == "__main__":
    main()
