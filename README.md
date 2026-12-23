# Vitrina

PWA para gestionar colecciones con fotos (latas, juguetes...). Funciona sin conexion y guarda los datos solo en el dispositivo.

Se publica con GitHub Pages desde la rama `main`, carpeta raiz.

## Quitar el fondo

Las fotos pueden quitarse el fondo en el propio móvil con [@imgly/background-removal](https://github.com/imgly/background-removal-js) 1.4.5 y su modelo pequeño, guardados en `vendor/bg/` (licencia AGPL-3.0, ver `vendor/bg/LICENSE-imgly-AGPL.md`). Nada se envía a ningún servidor.

## Modelos 3D

Los modelos .glb se ven y giran con [model-viewer](https://modelviewer.dev/) 4.4.0 de Google (Apache-2.0), guardado en `vendor/model-viewer.min.js`.

## Códigos de barras

El escáner usa [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9 (MIT), guardado en `vendor/zxing-3.1.9/`, porque Safari no trae lector propio. Se descarga con la app y funciona sin conexión. Las imágenes de la cámara no salen del móvil.
