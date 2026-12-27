# D'Nexus

Sitio web estático para D'Nexus – Servicios Digitales y Académicos.

## Tecnologías

- HTML5
- CSS3
- JavaScript sin frameworks
- GitHub Pages

## Ejecutar localmente

Desde la carpeta del proyecto:

```powershell
python -m http.server 8080
```

Luego abre `http://localhost:8080`.

## Modificar textos

- Los textos principales están en `index.html`.
- Los servicios, categorías, precios, descripciones y tiempos están centralizados en `script.js`.

## Organizar el catálogo

La página principal muestra las categorías. Al elegir una, se abre su catálogo con búsqueda, precios y botones para solicitar cada servicio. Los títulos y el orden de las categorías están en `categories` y sus descripciones en `categoryDescriptions`, en `script.js`; ambos arreglos deben conservar el mismo orden.

## Modificar precios

Busca el servicio dentro del arreglo `services` en `script.js` y cambia su propiedad `price`.
También puedes editar los tres paquetes destacados directamente en `index.html`.
Los precios actuales son preliminares y el precio final depende de complejidad, extensión y plazo.

## Agregar un servicio

Agrega un objeto al arreglo `services` en `script.js`:

```javascript
{name:"Nombre",category:categories[0],description:"Descripción",price:"A cotizar",delivery:"Se coordina",includes:"Qué incluye"}
```

Asigna cada servicio a una sola categoría para evitar que aparezca duplicado o que una solicitud seleccione una categoría distinta.

## Cambiar imágenes

Reemplaza los archivos dentro de `assets/` conservando sus nombres. Para cambiar el logo, reemplaza `assets/logo.svg`.

## Actualizar el sitio publicado

1. Realiza los cambios.
2. Ejecuta `git add .`.
3. Ejecuta `git commit -m "Actualización del sitio"`.
4. Ejecuta `git push`.
GitHub Pages actualizará el sitio en unos minutos.

## Privacidad

El formulario prepara un mensaje y abre WhatsApp. No guarda datos en una base de datos ni contiene un servidor.
