# OCUPASALUD — Página web editable

Esta carpeta contiene la página web para trabajarla en **Visual Studio Code**.
Está hecha en HTML, CSS y JavaScript. No necesita instalar Node.js ni un framework.

## Cómo abrirla en Visual Studio Code

1. Descomprime el ZIP.
2. Abre **Visual Studio Code**.
3. Entra a **Archivo > Abrir carpeta** y selecciona `ocupasalud-vscode`.
4. Abre `index.html`. Puedes abrir ese archivo directamente en tu navegador para ver la página.
5. Si quieres que el navegador se actualice al guardar, instala la extensión opcional **Live Server** de VS Code, haz clic derecho en `index.html` y elige **Open with Live Server**.

## Qué editar

| Archivo o carpeta | Para qué sirve |
| --- | --- |
| `index.html` | Textos, títulos, secciones, botones y estructura de la página |
| `styles.css` | Colores, letras, tamaños, espacios, animaciones y diseño en celular |
| `script.js` | Menú activo, ventanas emergentes, asistente Ocu y otras interacciones |
| `assets/` | Imágenes que se muestran en la página |

## Logotipo oficial y retrato del médico

- El logotipo oficial se encuentra en `assets/ocupasalud-logo-nuevo.png`. Aparece tanto en la esquina superior izquierda como en el pie de página. En `index.html` ambos usan la misma imagen con las clases `header-logo` y `footer-logo`; su tamaño para computadora y celular se ajusta en `styles.css`.
- El recuadro azul de la sección del Dr. Antonio Estela utiliza `assets/dr-antonio-estela-retrato.png`, un retrato ilustrativo preparado a partir de la captura de referencia. Si tienes la fotografía original del médico, reemplaza ese archivo con su versión oficial (idealmente con fondo transparente).
- Los datos de especialidad, CMP y formación siguen como **Por confirmar** hasta que se faciliten los oficiales.

## Cambiar fotografías

Las imágenes incluidas son **capturas ilustrativas tomadas del video de referencia**. Para reemplazarlas:

1. Coloca tu nueva imagen en la carpeta `assets`.
2. Puedes usar el mismo nombre de la imagen que vas a reemplazar, o editar su nombre en `index.html`.
3. Guarda los cambios y actualiza el navegador.

## Colocar el video en la portada (Inicio)

El recuadro grande que aparece junto al título **«Cuidamos a quienes hacen crecer tu empresa»** ya acepta un video real. Cuando no existe el archivo, verás una imagen con el texto «Video institucional · Próximamente»; esto es normal.

1. Consigue el video definitivo en formato **MP4** (preferentemente codificado con H.264 para que funcione en celulares y computadoras).
2. Cámbiale el nombre exactamente a **`video-inicio.mp4`**.
3. Cópialo dentro de la carpeta **`assets`**, junto a las fotografías.
4. Abre `index.html` con **Live Server** en Visual Studio Code y actualiza la página. El video aparecerá con controles para reproducirlo, pausarlo y ajustar el volumen.
5. Si prefieres conservar otro nombre, cambia la ruta `assets/video-inicio.mp4` en el elemento `<source>` de `index.html`.

**Importante:** el video no está incluido todavía en este ZIP porque falta el MP4 definitivo. Al agregarlo a tu copia de VS Code, se verá localmente; para que aparezca también en la página publicada, hay que volver a publicar los archivos actualizados. También puedes adjuntarme el MP4 aquí para que lo incorpore yo.

## Colocar el video del Dr. Antonio Estela

La sección del doctor también tiene un **reproductor real**, independiente del de Inicio. No necesitas reemplazar ninguna línea de código.

1. Guarda el video del médico en formato **MP4** (se recomienda H.264).
2. Ponle el nombre exacto **`video-doctor.mp4`**.
3. Cópialo dentro de la misma carpeta **`assets`** de este proyecto.
4. Actualiza `index.html` en Live Server. El video sustituirá automáticamente la portada de «Próximamente», sin modificar la foto o la ficha del doctor.

Los dos archivos son distintos: `assets/video-inicio.mp4` corresponde a la portada y `assets/video-doctor.mp4` a la presentación del médico. **Ninguno está incluido** porque todavía no se ha recibido el video definitivo. Para actualizar también la web publicada tendrás que subir los MP4 con la nueva versión o enviármelos aquí.

## Animación de la línea central en «Nosotros»

En la sección **Nosotros**, la línea vertical se ilumina suavemente a medida que bajas o subes por la página. Un pequeño punto de luz sigue tu desplazamiento y los círculos numerados se destacan de forma sutil, uno por uno, al llegar a ellos. También funciona en pantallas pequeñas.

- En `index.html` encontrarás `id="about-timeline"` y el elemento `timeline-progress`.
- En `styles.css` están los colores y el diseño del brillo, los círculos y la animación suave. Busca el comentario `Recorrido luminoso de «Nosotros»`.
- En `script.js`, la función `updateTimelineProgress()` calcula el avance a partir de la posición del scroll. El valor `0.52` corresponde a la altura de la pantalla donde se considera que un paso ha sido alcanzado.
- El efecto respeta la configuración del dispositivo para reducir animaciones.

## Línea de signos vitales al inicio y al final

En la parte inferior de **Inicio** y justo al comenzar el **pie de página** hay una línea turquesa con picos de electrocardiograma que avanzan continuamente, como en el último video de referencia. Es un efecto tenue para no distraer del contenido.

- En `index.html`, las líneas usan las clases `vitals-line--hero` y `vitals-line--footer`.
- El dibujo editable se encuentra en `assets/onda-vital.svg`.
- En `styles.css`, busca `Señal de signos vitales` para modificar la posición, el ancho o la transparencia (`opacity`).
- Puedes cambiar `animation: vitals-flow 10s linear infinite` para ajustar la velocidad: por ejemplo, `15s` es más lento y `6s` es más rápido.
- Si el visitante tiene activada la opción de reducir movimiento, las ondas quedan estáticas.

## Agregar las empresas que confían en Ocupasalud

La sección **Empresas que confían en nosotros** tiene una banda animada que mueve los logotipos **de derecha a izquierda** y se repite sin interrupciones. Cuando pasas el cursor sobre ella, el movimiento se pausa.

1. Abre la carpeta `assets/empresas`.
2. Encontrarás seis imágenes de ejemplo: `empresa-01.svg` hasta `empresa-06.svg`.
3. Sustituye cada imagen por el logotipo real correspondiente. Puedes mantener los nombres y convertir los logos a SVG, o usar archivos PNG/JPG y actualizar sus rutas en `index.html`.
4. Para agregar más empresas, copia uno de los bloques `<div class="company-logo">...</div>` dentro de la sección `Empresas` de `index.html` y cambia la ruta de la imagen.
5. El sitio duplicará automáticamente la lista para que la animación siga siendo continua. No hace falta copiarla dos veces.

Si quieres cambiar la velocidad, edita `animation: company-flow 29s linear infinite` en `styles.css`: un valor más alto, como `40s`, hace que avance más lentamente.

## Personalizar la sección azul con fotografías en media luna

Justo debajo de **Empresas que confían en nosotros** hay una sección azul con fotografías que recorren continuamente una curva de media luna, de derecha a izquierda. También incluye el mensaje central y el botón **Contáctanos**.

- En `index.html` busca `class="care-showcase"` y cambia los archivos de imagen dentro de los bloques `care-arc-card`. Puedes agregar tantas fotografías como necesites copiando un bloque completo.
- En `styles.css` busca `.care-showcase` para editar fondo, tipografía, tamaño de imágenes y posición del mensaje.
- En `script.js` busca `const careArc` para ajustar la velocidad del movimiento (valor `50` en el cálculo de `distance`) o la curvatura (valor de `arcHeight`).
- Al pasar el cursor por encima de esta sección el movimiento se pausa. Se respeta también la opción de accesibilidad de reducir movimiento del dispositivo.

## WhatsApp oficial configurado

En `script.js`, al principio, encontrarás:

```js
const WHATSAPP_NUMBER = '51921689864';
```

Ya está configurado el número **+51 921 689 864**. Tanto el botón **Contáctanos** de la sección azul como las opciones de WhatsApp de la página abren una conversación con este destinatario. Si cambia el número, edítalo en esta línea con el código del país y **solo dígitos** (sin el símbolo `+` ni espacios).

## Importante

- Los videos institucionales y ciertos datos del médico siguen marcados como pendientes, igual que en la referencia.
- El proyecto funciona localmente, sin depender del enlace privado de ChatGPT Sites.
- Las imágenes y archivos están organizados en rutas relativas, para que puedas mover toda la carpeta sin romper la página.
- Para publicar modificaciones en Internet necesitarás subir esta carpeta a un servicio de hosting o conectarla a tu dominio.

¡Listo! Ya puedes modificar OCUPASALUD desde VS Code.
