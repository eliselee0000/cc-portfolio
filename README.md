# Critical Computation Lab portfolio

Elise Lee / Parsons MFA Design and Technology / Fall 2026

The front page is one three second shot. It starts on a building at night,
full of lit windows. Click once and the camera goes up to my window, through
the glass, across the room, and stops square on the monitor on my desk. When
it stops, the screen comes on, and the whole site lives inside that monitor:
the work on the right, a short note at the bottom left. Every page is the
same photograph of the desk with a different thing on the screen.

## Files

The site is in two halves: the room, which loads once, and the pages that
load on the monitor inside it.

```
index.html      the room: the shot, the desk, and a frame on the monitor
enter.css       the room
enter.js        plays the shot and fits the frame onto the monitor

home.html       what is on the screen when you arrive
ch01 - ch07     one page per project
about.html      about
notes.html      what I learned
style.css       the screen
screen.js       runs inside the screen

video/          the shot, as mp4 and webm
img/            the first and last frames, and two stills
sketches/       one p5.js file per project
```

Clicking a project changes only what is in the frame, so the desk, the lamp
and the candles never reload or flicker. HOME is the one exception: it puts
you back on the street, at the first frame, and waits for a click the way it
did the first time. It never plays the shot by itself. Opening a project page on its own
sends you to `index.html#ch05`, which opens the room with that project
already on the screen, so every project still has its own link.

## The shot

`video/enter.mp4` is 1280 x 720, three seconds, 60 frames a second. It was cut
from a longer take:

- The original slowed right down from the window onwards. Every frame was
  measured for how much it magnified, and the frames were laid out again so
  the zoom grows at the same rate the whole way, with the only slowdown in
  the last half second as it arrives.
- A faint gold line ran down the middle of the window: the edge of the
  sliding pane. It was tracked frame by frame against the monitor screen,
  which is flat enough to see it against, and painted out.
- The last frame is framed so the monitor screen sits dead centre.

`img/first.jpg` is the first frame, used as the poster before anything plays.
`img/desk.jpg` is the last frame, and it is the background of every other
page, which is what makes the hand-over at the end invisible.

If you ever replace the video, replace those two stills with its real first
and last frames, and measure the monitor screen in the new last frame. Those
four numbers live in `enter.css` under `.screenfit`:

```
left 6.953%   top 14.861%   width 85.86%   height 70.14%
```

and the same panel width appears once in `enter.js` as `PANEL = 0.8586`.

On a phone the monitor would be wider than the screen, so below 860px the
picture is dropped and the site lays itself out as an ordinary page.

## The sketches

```
sketches/a1.js  Locating Space, Locating Place
sketches/a2.js  Face Generator
sketches/a3.js  Time in the Sun
sketches/a4.js  Exquisite Corpse
sketches/a5.js  Who's Home
sketches/a6.js  Saved For Later
sketches/a7.js  Moving Rooms
sketches/a7-images.js        the two rooms a7 draws, kept as data
sketches/room-korea.png
sketches/room-newyork.png    the same two pictures as files
```

Each project page loads its own sketch, and each one gets a clean page of its
own inside the frame, so two sketches can never collide over the same name.

Each file is the sketch exactly as it runs on OpenProcessing, with one line
added inside `setup()`:

```js
let c = createCanvas(600, 600);
c.parent("holder");
```

That line is what puts the canvas in the showcase panel instead of at the
bottom of the page. If you change a sketch on OpenProcessing later, paste the
new code over the file and add those two lines again. The canvas is then
sized to fit the panel by `screen.js`, so any canvas size works.

`a7.js` has two extra changes. There is a guard at the top of `draw()`,
because its pictures finish loading after `setup()` starts. And the pictures
are read from `a7-images.js`, where they are stored as data, because a
browser refuses to hand p5 a local image file when the page is opened
straight from the folder rather than from a web address.

## Publishing to GitHub Pages

### One time only

1. Make a free account at <https://github.com>.
2. Download GitHub Desktop: <https://desktop.github.com>. It does the Git part
   for you, no terminal needed. Sign in with the account from step 1.

### Put the site on GitHub

1. In GitHub Desktop: File > Add Local Repository, choose this `cc-portfolio`
   folder. It will say the folder is not a repository and offer to create one.
   Do that.
2. Name it `cc-portfolio`. Click Create Repository.
3. In the bottom left box type a message like `first version`, then click
   Commit to main.
4. Click Publish repository at the top. Uncheck "Keep this code private",
   because GitHub Pages needs a public repository on a free account. Click
   Publish Repository.

### Turn on Pages

1. Go to `https://github.com/YOUR-USERNAME/cc-portfolio`.
2. Settings > Pages in the left sidebar.
3. Under Build and deployment: Source = Deploy from a branch,
   Branch = main, folder = / (root). Click Save.
4. Wait a minute or two, then reload. A green box appears with your URL:

   ```
   https://YOUR-USERNAME.github.io/cc-portfolio/
   ```

That URL is what you submit, along with the repository link.

### Changing something later

Edit a file, open GitHub Desktop, type a message, Commit to main, Push origin.
The live site updates within a minute.

## Submitting

| Part | What to hand in |
|---|---|
| Part 1 | `index.html` (the HTML structure) |
| Part 2 | `index.html` + `style.css` |
| Part 3 | the GitHub Pages URL + the repository URL |

## Notes

No frameworks. Plain HTML, two stylesheets, one small script, and p5.js from a
CDN. The video is muted and plays on a click, which is what every browser
allows. If it cannot play for any reason, the page lands on the desk straight
away rather than getting stuck, and the Skip button in the corner does the
same on purpose. `prefers-reduced-motion` skips the shot.
