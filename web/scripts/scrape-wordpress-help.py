import json
import re
import urllib.request

URLS = [
    "https://ayudawordpress.siempre.net.co/docs/que-es-wordpress-y-para-que-sirve/",
    "https://ayudawordpress.siempre.net.co/docs/como-recuperar-la-contrasena-de-wordpress/",
    "https://ayudawordpress.siempre.net.co/docs/como-acceder-al-la-administracion-de-tu-pagina-web/",
    "https://ayudawordpress.siempre.net.co/docs/escritorio-de-wordpress/",
    "https://ayudawordpress.siempre.net.co/docs/actualizaciones/",
    "https://ayudawordpress.siempre.net.co/docs/todas-las-entradas/",
    "https://ayudawordpress.siempre.net.co/docs/anadir-nueva/",
    "https://ayudawordpress.siempre.net.co/docs/categorias/",
    "https://ayudawordpress.siempre.net.co/docs/etiquetas/",
    "https://ayudawordpress.siempre.net.co/docs/biblioteca/",
    "https://ayudawordpress.siempre.net.co/docs/anadir-nuevo/",
    "https://ayudawordpress.siempre.net.co/docs/editar-imagen/",
    "https://ayudawordpress.siempre.net.co/docs/como-subir-videos-a-wordpress/",
    "https://ayudawordpress.siempre.net.co/docs/anadir-un-usuario-a-wordpress/",
    "https://ayudawordpress.siempre.net.co/docs/elementor-popup-como-crear-editar-y-configurar-ventanas-emergentes/",
]


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=40) as response:
        return response.read().decode("utf-8", "replace")


def unique(items: list[str]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


out = []
for url in URLS:
    html = fetch(url)
    imgs = re.findall(r'<img[^>]+src="([^"]+)"', html)
    imgs = [
        img
        for img in imgs
        if "wp-content/uploads" in img
        and "cropped-wordpress" not in img
        and "150x150" not in img
        and "emoji" not in img
    ]
    yts = re.findall(r"(?:youtube(?:-nocookie)?\.com/embed/|youtu\.be/)([A-Za-z0-9_-]{11})", html)
    title_match = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S)
    title = re.sub(r"<[^>]+>", "", title_match.group(1) if title_match else "").strip()
    out.append(
        {
            "url": url,
            "title": title,
            "youtube": unique(yts),
            "images": unique(imgs)[:25],
            "imgcount": len(unique(imgs)),
        }
    )

print(json.dumps(out, ensure_ascii=False, indent=2))
