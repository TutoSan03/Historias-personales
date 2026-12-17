# Mi blog de historias

Página estática (HTML, CSS y JavaScript). No necesita instalar nada.

## Estructura

- `index.html`, `style.css`, `script.js`: la página.
- `datos/`: las listas (títulos y fechas) de cada apartado.
- `textos/`: tus textos sueltos (`.txt`).
- `capitulos/`: los capítulos de la historia larga.
- `mujer/`: textos y `fotos/` para "Todo para mi mujer".

## Subir un texto nuevo

1. Guarda el archivo, por ejemplo `textos/mi-historia.txt`. Separa los párrafos con una línea en blanco.
2. Agrega una entrada en `datos/textos.json` (con coma entre entradas):
   `{"id": "mi-historia", "titulo": "Mi historia", "fecha": "2026-12-20", "archivo": "textos/mi-historia.txt"}`
3. El `id` es único, sin espacios ni tildes. La fecha va como AAAA-MM-DD.

Capítulos: lo mismo en `datos/capitulos.json`, dentro de la lista `capitulos`.

Para ella: en `datos/mujer.json`, dentro de `items`.
- Texto: `{"id": "...", "tipo": "texto", "titulo": "...", "fecha": "...", "archivo": "mujer/archivo.txt"}`
- Foto: `{"id": "...", "tipo": "foto", "titulo": "...", "fecha": "...", "imagen": "mujer/fotos/foto.jpg"}`

Las fotos pesan menos si las reduces antes (unos 1600 px de ancho está bien).

## Probarlo en tu computador

El navegador no deja cargar los archivos con doble clic. Abre una terminal en esta carpeta y ejecuta:

    python -m http.server 8000

Luego entra a http://localhost:8000

## Publicarlo en GitHub Pages

1. Crea un repositorio en GitHub y sube esta carpeta:

       git init
       git add .
       git commit -m "Primer commit"
       git branch -M main
       git remote add origin https://github.com/TU-USUARIO/mi-blog.git
       git push -u origin main

2. En el repositorio: Settings, Pages, Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/mi-blog/`.

Para cada texto nuevo: `git add .`, `git commit -m "Nuevo texto"`, `git push`.

## Importante

GitHub Pages es público: cualquiera con el enlace puede ver todo, también "Todo para mi mujer". Si es algo muy íntimo, considera un repositorio privado con hosting restringido.
