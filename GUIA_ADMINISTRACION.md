# Guía sencilla para administrar D'Nexus

## Cambiar WhatsApp

Busca `WHATSAPP_NUMBER` al inicio de `script.js`. Usa el número internacional completo sin espacios ni símbolos.

Ejemplo:

```javascript
const WHATSAPP_NUMBER = "51905906701";
```

## Cambiar horario

Edita el texto con id `hours` en `index.html`.

## Cambiar categorías y servicios

La portada muestra las categorías disponibles. Al pulsar una, se abre su lista de servicios. En `script.js`, cambia el título correspondiente en el arreglo `categories` y su descripción en la misma posición de `categoryDescriptions`. Para mover o agregar un servicio, usa ese título mediante `category: categories[n]` en el arreglo `services`. Mantén cada servicio en una sola categoría.

## Cambiar redes sociales

Cuando tengas enlaces confirmados, agrégalos al pie o a la sección de contacto en `index.html`.

## Cambiar un precio

Abre `script.js`, busca el nombre del servicio y cambia el texto de `price`.

Ejemplo:

```javascript
price:"Desde S/15"
```

## Agregar una pregunta frecuente

Agrega un bloque `<details>` dentro de la sección con id `faq` en `index.html`.

## Publicar cambios

1. Guarda el proyecto.
2. Abre una terminal en la carpeta.
3. Ejecuta:

```powershell
git add .
git commit -m "Actualizar información"
git push
```

4. Espera unos minutos y verifica el enlace público.

No debes usar ningún método de pago ni afirmar que está confirmado hasta coordinarlo directamente por WhatsApp.
