# Palabras Encadenadas

Juego de palabras encadenadas hecho con React para el Trabajo Final Integrador de Interfaces de Usuario (UNQ, 2° cuatrimestre 2026).

El objetivo es formar la cadena más larga posible de palabras válidas antes de que se agote el tiempo: cada palabra tiene que empezar con la última letra de la anterior.

## Requisitos

- [Node.js](https://nodejs.org/) 20.19 o superior (incluye npm).
- [Git](https://git-scm.com/).
- Conexión a internet: las palabras se validan con una API externa (`https://word-api-hmlg.vercel.app`).

## Cómo descargar e instalar el proyecto

```bash
git clone https://github.com/BautistaBritos/unq-ui-bautista-britos-trabajo-final.git
cd unq-ui-bautista-britos-trabajo-final
npm install
```

## Cómo ejecutarlo localmente

```bash
npm run dev
```

Después abrí en el navegador la URL que aparece en la terminal (por defecto `http://localhost:5173`).

## Cómo se juega

1. Escribí tu nombre y tocá **Jugar**.
2. La primera palabra puede ser cualquiera. El reloj de 15 segundos arranca cuando la aceptan.
3. Cada palabra nueva tiene que empezar con la última letra de la anterior, existir en el diccionario y no estar repetida. No importan las tildes ni las mayúsculas, pero la ñ cuenta como una letra distinta de la n.
4. Cada palabra válida suma 1 punto por letra y vuelve el reloj a 15 segundos. Las palabras inválidas no suman ni reinician el reloj, y el juego avisa el motivo.
5. Cuando el reloj llega a 0 termina la partida y el puntaje se guarda en el ranking.

## Funcionalidades

- Partida completa: puntaje acumulado, tiempo restante, letra con la que hay que seguir y la cadena de palabras.
- Mensajes para cada palabra rechazada: no existe, ya fue utilizada o no respeta la cadena.
- Pantalla de fin de partida con la cantidad de palabras, el puntaje final y la cadena completa.
- Posibilidad de jugar varias partidas seguidas.
- Ranking local con los 10 mejores puntajes y el nombre de cada jugador, guardado en el navegador.
- Diseño responsive para celular, tablet y computadora.

## Estructura del proyecto

```
src/
  assets/fonts/      Tipografías del juego
  components/        Componentes de la interfaz (juego, inicio, ranking y comunes)
  game/              Reglas del juego, puntaje y mensajes
  hooks/             useGame: estado de la partida y el reloj
  screens/           Pantallas de inicio, partida y ranking
  services/          API de palabras y ranking guardado en el navegador
  styles/            Estilos globales
  utils/             Funciones auxiliares
```

## Tecnologías

- React 19 con TypeScript.
- Vite.
- CSS Modules.
- axios para las consultas a la API.
- [lucide-react](https://lucide.dev/) para los íconos.
- oxlint para revisar el código (`npm run lint`).
- Tipografías [Outfit](https://fonts.google.com/specimen/Outfit) y [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue), de Google Fonts.
