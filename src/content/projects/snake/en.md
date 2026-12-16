## About this project

As a child, I programmed on an Atari, with a little cassette recorder to store my code. One of my first games was a caterpillar that ate grains and grew longer with every bite. This is my remake, some forty years later: in JavaScript, in the browser, and in the style of this website.

A few of the grains have changed along the way, though: among them you'll find aircraft, suitcases and clouds. Small keepsakes from a time that stayed with me for many years. The snake is welcome to eat them. After all, you can still grow from your past.

Click the board to start. Steer with the arrow keys or W A S D. On a phone or tablet, buttons will appear.

## How it works

- **A grid of 20 × 20 cells**, drawn on a `<canvas>`.
- **The snake is a list of cells.** With every step, the snake moves one cell forward. When it eats a grain, it grows by one segment. Most grains are blue, but now and then a grain in a different colour or a special symbol appears, such as an aircraft, a suitcase or a cloud.
- **A game loop** moves the snake one step forward every 150 milliseconds.
- **Collisions:** hit the edge or yourself, and it's game over.
- **Your record** is saved in your own browser.

## What I learned

Drawing on a canvas, starting and stopping a game loop, and splitting a game into states: the start screen, playing, and game over. And a nice detail: the snake may move onto the cell where its tail still is, because the tail moves on in the same step.