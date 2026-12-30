#!/usr/bin/env python3
"""
Otimizador de fotografias do portfólio Dois Z Fotografias (macOS sips).

Converte fotografias originais em versões web responsivas (AVIF + JPEG fallback)
nos tamanhos miniatura (720px) e visualização ampliada/lightbox (1800px),
preservando exatamente a proporção original de cada foto e removendo caracteres
especiais dos nomes de arquivo.

Uso:
  python3 scripts/optimize-portfolio.py --source "/Users/paulogustavo/Desktop/Portfólio" --clean
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_BASE = ROOT / "assets" / "portfolio"

FOLDER_MAP = {
    "Esportivo": "esportivo",
    "Esportivo/Corridas": "esportivo",
    "Esportivo/Kart": "esportivo",
    "Esportivo/Treinos": "esportivo",
    "Corporativo": "corporativo",
    "Casamento": "casamento",
    "Aniversario/Infantil": "aniversario",
    "Aniversario/Adulto": "aniversario",
    "Eventos": "eventos",
    "Ensaios": "ensaios",
}

THUMB_MAX_PX = 720
FULL_MAX_PX = 1800
AVIF_THUMB_QUALITY = "52"
AVIF_FULL_QUALITY = "58"
JPG_THUMB_QUALITY = "76"
JPG_FULL_QUALITY = "82"


def normalize_ascii(text: str) -> str:
    nfkd = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch))


def slugify_filename(stem: str) -> str:
    clean = normalize_ascii(stem).lower()
    clean = re.sub(r"[^a-z0-9]+", "-", clean).strip("-")
    return clean


def get_dimensions(img_path: Path) -> tuple[int, int]:
    out = subprocess.check_output(
        ["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(img_path)],
        text=True,
    )
    width = int(re.search(r"pixelWidth:\s*(\d+)", out).group(1))
    height = int(re.search(r"pixelHeight:\s*(\d+)", out).group(1))
    return width, height


def run_sips(src: Path, dst: Path, max_px: int, fmt: str, quality: str) -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "sips",
            "-Z",
            str(max_px),
            "-s",
            "format",
            fmt,
            "-s",
            "formatOptions",
            quality,
            str(src),
            "--out",
            str(dst),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def resolve_default_source() -> Path:
    for candidate in [
        ROOT / "assets" / "Portfo\u0301lio",
        ROOT / "assets" / "Portfólio",
    ]:
        if candidate.exists():
            return candidate
    return ROOT / "assets" / "Portfólio"


def optimize_all(source_base: Path, clean: bool) -> None:
    if not source_base.exists():
        raise SystemExit(f"Pasta de origem não encontrada: {source_base}")

    if clean and OUT_BASE.exists():
        shutil.rmtree(OUT_BASE)
    OUT_BASE.mkdir(parents=True, exist_ok=True)

    manifest: dict[str, dict] = {}
    processed = 0

    for dirpath, _, filenames in sorted(os.walk(source_base)):
        rel_dir = normalize_ascii(str(Path(dirpath).relative_to(source_base)))
        if rel_dir == ".":
            continue
        target_folder = FOLDER_MAP.get(rel_dir)
        if not target_folder:
            target_folder = slugify_filename(rel_dir)

        for fname in sorted(filenames):
            if not fname.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".avif")):
                continue
            src = Path(dirpath) / fname
            slug = slugify_filename(src.stem)
            out_dir = OUT_BASE / target_folder

            full_avif = out_dir / f"{slug}.avif"
            full_jpg = out_dir / f"{slug}.jpg"
            thumb_avif = out_dir / f"{slug}-thumb.avif"
            thumb_jpg = out_dir / f"{slug}-thumb.jpg"

            if not full_avif.exists():
                run_sips(src, full_avif, FULL_MAX_PX, "avif", AVIF_FULL_QUALITY)
            if not full_jpg.exists():
                run_sips(src, full_jpg, FULL_MAX_PX, "jpeg", JPG_FULL_QUALITY)
            if not thumb_avif.exists():
                run_sips(src, thumb_avif, THUMB_MAX_PX, "avif", AVIF_THUMB_QUALITY)
            if not thumb_jpg.exists():
                run_sips(src, thumb_jpg, THUMB_MAX_PX, "jpeg", JPG_THUMB_QUALITY)

            w, h = get_dimensions(full_jpg)
            tw, th = get_dimensions(thumb_jpg)

            key = f"{target_folder}/{slug}"
            manifest[key] = {
                "sourceFile": fname,
                "folder": target_folder,
                "slug": slug,
                "width": w,
                "height": h,
                "thumbWidth": tw,
                "thumbHeight": th,
                "fullAvif": f"/assets/portfolio/{target_folder}/{slug}.avif",
                "fullJpg": f"/assets/portfolio/{target_folder}/{slug}.jpg",
                "thumbAvif": f"/assets/portfolio/{target_folder}/{slug}-thumb.avif",
                "thumbJpg": f"/assets/portfolio/{target_folder}/{slug}-thumb.jpg",
            }
            processed += 1

    out_json = ROOT / "scripts" / "optimized-manifest.json"
    out_json.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Concluído: {processed} fotografias otimizadas. Manifesto salvo em {out_json.relative_to(ROOT)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=None, help="Pasta raiz de origem do portfólio")
    parser.add_argument("--clean", action="store_true", help="Remove arquivos antigos de assets/portfolio antes de gerar")
    args = parser.parse_args()
    src_path = args.source if args.source else resolve_default_source()
    optimize_all(src_path, args.clean)
