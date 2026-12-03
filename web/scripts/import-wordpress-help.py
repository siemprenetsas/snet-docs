"""Download WordPress BetterDocs posts and their images for paginas-web.

MIGRACIÓN HISTÓRICA: NO VOLVER A EJECUTAR.
Este script hizo la importación inicial de las guías de Páginas web desde el
WordPress anterior. Las guías se ajustaron después; ejecutarlo de nuevo podría
sobrescribirlas. Además descarga las imágenes en JPG/PNG, y el sitio ahora usa
solo WebP.
"""

from __future__ import annotations

import json
import re
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_JSON = ROOT / "scripts" / "wordpress-help-dump.json"
IMG_ROOT = ROOT / "public" / "images" / "guides" / "paginas-web"

SLUG_MAP = {
    "que-es-wordpress-y-para-que-sirve": ("wordpress", "que-es-wordpress"),
    "como-recuperar-la-contrasena-de-wordpress": ("wordpress", "recuperar-contrasena"),
    "como-acceder-al-la-administracion-de-tu-pagina-web": ("wordpress", "acceder-administracion"),
    "escritorio-de-wordpress": ("escritorio", "escritorio"),
    "actualizaciones": ("escritorio", "actualizaciones"),
    "todas-las-entradas": ("entradas", "todas-las-entradas"),
    "anadir-nueva": ("entradas", "anadir-nueva"),
    "categorias": ("entradas", "categorias"),
    "etiquetas": ("entradas", "etiquetas"),
    "biblioteca": ("medios", "biblioteca"),
    "anadir-nuevo": ("medios", "anadir-nuevo"),
    "editar-imagen": ("medios", "editar-imagen"),
    "como-subir-videos-a-wordpress": ("medios", "subir-videos"),
    "anadir-un-usuario-a-wordpress": ("usuarios", "anadir-usuario"),
    "elementor-popup-como-crear-editar-y-configurar-ventanas-emergentes": (
        "elementor",
        "popups",
    ),
}


class TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []
        self.skip = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in {"script", "style", "noscript"}:
            self.skip = True
        if tag in {"p", "li", "h2", "h3", "h4", "br"}:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "noscript"}:
            self.skip = False
        if tag in {"p", "li", "h2", "h3"}:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if not self.skip:
            self.parts.append(data)


def fetch(url: str) -> bytes:
    from urllib.parse import urlsplit, urlunsplit, quote

    parts = urlsplit(url)
    safe = urlunsplit((parts.scheme, parts.netloc, quote(parts.path, safe="/-._~"), parts.query, parts.fragment))
    req = urllib.request.Request(safe, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as response:
        return response.read()


def strip_html(html: str) -> str:
    parser = TextExtractor()
    parser.feed(html)
    text = "".join(parser.parts)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def main() -> None:
    raw = json.loads(fetch("https://ayudawordpress.siempre.net.co/wp-json/wp/v2/docs?per_page=100"))
    docs = []
    for item in raw:
        slug = item["slug"]
        if slug not in SLUG_MAP:
            continue
        html = item["content"]["rendered"]
        title = re.sub(r"<[^>]+>", "", item["title"]["rendered"]).strip()
        images = unique(
            [
                src
                for src in re.findall(r'src="(https://ayudawordpress\.siempre\.net\.co/wp-content/uploads/[^"]+)"', html)
                if "cropped-wordpress" not in src
            ]
        )
        yts = unique(
            re.findall(
                r"(?:youtube(?:-nocookie)?\.com/embed/|youtu\.be/)([A-Za-z0-9_-]{11})",
                html,
            )
        )
        folder, file_slug = SLUG_MAP[slug]
        local_images = []
        dest_dir = IMG_ROOT / folder / file_slug
        dest_dir.mkdir(parents=True, exist_ok=True)
        for index, src in enumerate(images, start=1):
            clean = src.split("?")[0]
            ext = Path(clean).suffix or ".jpg"
            name = f"step-{index:02d}{ext.lower()}"
            dest = dest_dir / name
            if not dest.exists():
                try:
                    dest.write_bytes(fetch(clean))
                except Exception as error:
                    print("skip image", clean, error)
                    continue
            local_images.append(f"/images/guides/paginas-web/{folder}/{file_slug}/{name}")
        docs.append(
            {
                "slug": slug,
                "folder": folder,
                "file": file_slug,
                "title": title,
                "html": html,
                "text": strip_html(html),
                "youtube": yts,
                "images": local_images,
                "source": item["link"],
            }
        )
    OUT_JSON.write_text(json.dumps(docs, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"wrote {len(docs)} docs to {OUT_JSON}")
    for doc in docs:
        print(doc["file"], "imgs", len(doc["images"]), "yt", doc["youtube"], "chars", len(doc["text"]))


def unique(items: list[str]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


if __name__ == "__main__":
    main()
