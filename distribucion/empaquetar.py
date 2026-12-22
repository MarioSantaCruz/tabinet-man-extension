"""Crea los dos ZIP de distribución a partir del mismo código fuente"""
from argparse import ArgumentParser
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import json

RAIZ = Path(__file__).resolve().parent.parent
# Incluir solo los archivos necesarios para la extensión y sus licencias
ARCHIVOS = (
    "LICENSE",
    "LICENSES/CC-BY-SA-4.0.txt",
    "BRANDING.md",
    "THIRD_PARTY_NOTICES.md",
    "datos/videoPagina.js",
    "negocio/gestionarPiP.js",
    "presentacion/accion.js",
    "presentacion/avisoPiP.js",
    "presentacion/accesoPiP.js",
    "presentacion/accesoPiP.html",
    "presentacion/accesoPiP.css",
    "presentacion/guiaPiP.js",
    "presentacion/guiaPiP.html",
    "presentacion/guiaPiP.css",
    "presentacion/navegador.js",
    "presentacion/idioma.js",
    "presentacion/tabinet.css",
    "recursos/fuentes/departure-mono/DepartureMono-Regular.woff2",
    "recursos/fuentes/departure-mono/LICENSE",
    "recursos/iconos/TabTab.png",
    "recursos/iconos/icono16.png",
    "recursos/iconos/icono32.png",
    "recursos/iconos/icono32_2.png",
    "recursos/iconos/icono48.png",
    "recursos/iconos/icono48_3.png",
    "recursos/iconos/icono128.png",
    "recursos/tabinet-man-activar-pip-brave.gif",
)


def archivos_distribucion(manifiesto):
    catalogos = sorted((RAIZ / "_locales").glob("*/messages.json"))
    predeterminado = RAIZ / "_locales" / manifiesto["default_locale"] / "messages.json"
    if predeterminado not in catalogos:
        raise FileNotFoundError("No existe el catálogo predeterminado.")
    claves = set(json.loads(predeterminado.read_text(encoding="utf-8")))
    for catalogo in catalogos:
        if set(json.loads(catalogo.read_text(encoding="utf-8"))) != claves:
            raise ValueError(f"Catálogo con claves diferentes: {catalogo.parent.name}")

    archivos = [RAIZ / ruta for ruta in ARCHIVOS] + catalogos
    for archivo in archivos:
        if not archivo.is_file() or archivo.resolve() != archivo:
            raise ValueError(f"Archivo ausente o enlace simbólico: {archivo.relative_to(RAIZ)}")
    return sorted(archivos)


def empaquetar(destino):
    manifiesto = json.loads((RAIZ / "manifest.json").read_text(encoding="utf-8"))
    version = manifiesto["version"]
    archivos = archivos_distribucion(manifiesto)
    destino.mkdir(parents=True, exist_ok=True)

    for navegador in ("Chrome", "Firefox"):
        config = json.loads(json.dumps(manifiesto))
        if navegador == "Chrome":
            config.pop("browser_specific_settings", None)
            config["background"].pop("scripts", None)
        else:
            config.pop("minimum_chrome_version", None)
            config["background"].pop("service_worker", None)

        paquete = destino / f"Tabinet-Man-v{version}-{navegador}.zip"
        with ZipFile(paquete, "w", compression=ZIP_DEFLATED) as zip_ext:
            zip_ext.writestr("manifest.json", json.dumps(config, ensure_ascii=False, indent=2) + "\n")
            for ruta in archivos:
                zip_ext.write(ruta, ruta.relative_to(RAIZ).as_posix())
        with ZipFile(paquete) as zip_ext:
            if zip_ext.testzip() is not None:
                raise RuntimeError(f"Paquete dañado: {paquete}")
        print(paquete)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("destino", type=Path, help="Carpeta de salida de los ZIP")
    empaquetar(parser.parse_args().destino)
