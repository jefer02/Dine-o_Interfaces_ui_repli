# Reproductor espacial — React + Tailwind

Réplica de la interfaz tipo visionOS del diseño de referencia: panel de vidrio
flotante, dock lateral y barra de controles, sobre una sala de estar dibujada
en SVG.

## Requisitos

Node.js 18 o superior.

## Ejecutar

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (por defecto http://localhost:5173).

Para compilar:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  App.jsx                    Estado del reproductor y disposición general
  index.css                  Tailwind + clases .glass y barra de progreso
  components/
    RoomScene.jsx            Sala de estar en SVG (muro, sofá, mesa, lámpara)
    PlayerPanel.jsx          Panel de vidrio: cabecera, video, subtítulo, avance
    SideDock.jsx             Dock lateral de secciones
    ControlBar.jsx           Barra flotante de reproducción
    VideoFrame.jsx           Fotograma original en SVG
    Icons.jsx                Iconos de trazo
```

## Atajos de teclado

| Tecla | Acción |
|-------|--------|
| Espacio | Reproducir / pausar |
| ← → | Retroceder / avanzar |
| M | Silenciar |
| C | Subtítulos |

## Cambiar el contenido

`VideoFrame.jsx` es una escena vectorial propia. Para usar tu propio material,
reemplázalo por un `<video>` o `<img>` dentro del contenedor `aspect-video` de
`PlayerPanel.jsx`:

```jsx
<video src="/mi-video.mp4" className="h-full w-full object-cover" />
```

El título y el subtítulo se pasan como props desde `App.jsx`.

## Nota sobre el diseño de referencia

La maqueta original mostraba un fotograma de una película con derechos de autor.
La estructura, el vidrio esmerilado, los iconos y la disposición se reprodujeron
tal cual; el contenido dentro de la pantalla se sustituyó por una escena original.
