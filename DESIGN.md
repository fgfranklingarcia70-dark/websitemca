# Diseño

Dirección: **santuario tranquilo**. Mucho aire, un solo color de marca y jerarquía clara. Referencia: principios de impeccable.style.

## Color
Azul de marca `#233776` (tomado del logo), blanco y grises azulados. Modo oscuro automático. Colores de grupo (1 a 4) solo para distinguir equipos.

## Tipografía
Newsreader (títulos y cifras), Geist (texto). Escala: 40 / 24 / 19 / 15 / 13.

## Forma y movimiento
Radios 10 y 16. Bordes finos, sin sombras anchas. Entradas 400 ms con ease-out, botones 150 ms, pulsar = escala .96. Se respeta `prefers-reduced-motion`.

## Reglas
- Una acción principal por pantalla; la reunión del mes es lo más fuerte del panel.
- Nada de borde lateral de color, tarjetas dentro de tarjetas, ni etiquetas numeradas.
- Contraste mínimo 4.5:1; objetos táctiles de 44 px en pantallas táctiles.
- Todo el CSS usa los tokens de `css/tokens.css`; no se escriben colores sueltos.
