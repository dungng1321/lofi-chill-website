# Lofi Music Website

This project is a lofi music website built with Next.js and React. It provides a soothing and relaxing experience for users who enjoy listening to lofi music. The website is designed to create a calming ambiance with its minimalistic and aesthetically pleasing interface.

![Alt text](public/assets/imageDemo/demo1.png)
![Alt text](public/assets/imageDemo/demo2.png)

## Features

- **Music Player**: The website includes a music player that allows users to play, pause, skip, and control the volume of the lofi music tracks.

- **Noise mixes**: Start a ready-made mix of background noises, or save your own.

### Keyboard shortcuts

| Key            | Action                                |
| -------------- | ------------------------------------- |
| `Space` or `K` | Play / pause                          |
| `N` / `P`      | Next / previous song                  |
| `R`            | Rain on / off                         |
| `D`            | Day / night                           |
| `F`            | Hide the controls when idle, on / off |

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Install the dependencies: `yarn install`
4. Start the development server: `yarn dev`
5. Open http://localhost:3005 in your browser

## Scripts

- `yarn dev`: start the development server
- `yarn build` and `yarn start`: build and run the production version
- `yarn test`: run the tests (`yarn test:watch` to rerun them on change)
- `yarn lint`, `yarn typecheck`, `yarn format`: check and format the code

## Structure

- `src/app`: the Next.js page, layout, icons and web app manifest
- `src/features`: one folder per feature (player, noise, focus, todo, scene) with its components, state, styles and tests
- `src/components`: the layout shared by the features
- `src/store`: the Redux store and what is saved in the browser
- `src/styles`: colors and sizes shared by the CSS Modules
