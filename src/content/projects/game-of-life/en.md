## About this project

Game of Life was my second project during my internship at BSG, right after the staff administration system. It was a set assignment of the internship. To be honest, I was dreading it. The assignment felt very abstract: I didn't really understand what was meant, and I didn't see the point of it straight away. Until I started. From the moment the first cells began moving across the screen, I was hooked.

The Game of Life was invented in 1970 by the mathematician John Conway. It isn't a game you win. It is a board of cells that live or die according to a few simple rules. And those simple rules produce surprisingly lively patterns.

## The rules

Every cell looks at its eight neighbours:

- A living cell with **two or three** living neighbours stays alive.
- An empty cell with **exactly three** living neighbours comes alive.
- All other cells die or stay empty.

## The Java version

During my internship, I built the game in Java, with a Swing window. The window opens maximised and adapts to the size of the screen. At the bottom, there is a control panel where you can set, among other things:

- the **delay** between two generations,
- the **cell size**,
- the **density** used to fill the board at random,
- the **category** of patterns and the **pattern** itself.

I stored the patterns in an enum class, each one as an array. With the buttons, you can fill the board at random, show all patterns at once, or make a random pattern appear at a random spot. And you can draw with the mouse: you choose a pattern, and a click places exactly that pattern on the board.

## The live demo

Java doesn't run in the browser. That's why I translated the game into JavaScript for this website. You can try it right here at the top of this page: draw cells, pick a pattern, set the speed, and press Start. When the page opens, the Gosper glider gun is ready to go: a famous pattern that keeps firing small "gliders" forever.

## How it works

- **Two boards:** all cells have to change at the same time. If I changed the board directly, the first cells would affect the calculation of the next ones. So I calculate each new generation on a second board, and then simply swap the two.
- **A board without edges:** whatever leaves the board on the right comes back in on the left. That way, gliders can fly on forever.
- **A trace:** cells that have just died stay visible for a moment as a faint trace. That way, you can see the movement even when the game is paused.

## What I learned

Above all: a task that seems abstract becomes clear once you start. The meaning came while building, not before.

**The hardest part** was structuring the code. How many classes do I need? Where do I store the patterns? Should I use an enum, or is that not practical at all? I thought about that for a long time, before choosing an enum class with the patterns as arrays.

**The most fun** was coding the patterns: placing them at random on the board, and coming up with code that puts all the patterns side by side while still keeping them within the board. Drawing with the mouse was great fun too. For this, I wrote a MouseAdapter: a click places the chosen pattern with its centre right under the mouse pointer, and while dragging, a new pattern is stamped at most every 50 milliseconds. Otherwise, a single movement would pile dozens of patterns on top of each other.

Everything was new to me, and that is exactly what made it so enjoyable.
