## About this project

As a child, I programmed on an Atari, with a little cassette recorder to store my code. One of my first games was a caterpillar that ate grains and grew longer with every bite. This is my remake, some forty years later: in JavaScript, in the browser, and in the style of this website. The grains have, of course, become little aircraft. After all, I'm grounded these days. So down they go.

Click the board to start. Steer with the arrow keys or W A S D. On a phone or tablet, buttons appear.

## How it works

- **A grid of 20 × 20 cells**, drawn on a `<canvas>`.
- **The snake is a list of cells.** At every step a new head is added and the tail disappears. When it eats an aircraft, the tail stays, and it grows.
- **A game loop** moves the snake one step every 150 milliseconds.
- **Collisions:** hitting the edge or itself means game over.
- **Your record** is saved in your own browser.

## What I learned

Drawing on a canvas, starting and stopping a game loop, and dividing a game into states: the start screen, playing and game over. And a nice detail: the snake may move onto the cell where its tail still is, because the tail moves away in the same step.