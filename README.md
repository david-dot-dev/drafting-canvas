![## Drafting Canvas](https://raw.githubusercontent.com/DavidIreland1/drafting-canvas/main/public/images/drafting-canvas.svg)

Drafting Canvas is a free real time collaborative design tool created as open source project

Try it out [draftingcanvas.com](https://www.draftingcanvas.com/)

## Development

### Development Environment Setup

Clone the repo

```console
git clone https://github.com/david-dot-dev/drafting-canvas.git
```

cd into the drafting-canvas folder

```console
cd drafting-canvas
```

Install dev dependencies

```console
deno install
```

Run the node web server

```console
deno task dev
```

Open on localhost  
[localhost:3000](http://localhost:3000/)

## Technology Stack

### UI created with:

-   [NextJS](https://nextjs.org/)
-   [React](https://reactjs.org/)
-   [Redux](https://redux.js.org/)
-   [Redux Toolkit](https://redux-toolkit.js.org/)

### Real time state sync between peer users with:

-   [redux-scuttlebutt](https://github.com/grrowl/redux-scuttlebutt) modified
-   [scuttlebutt](https://github.com/dominictarr/scuttlebutt)
-   [Primus](https://github.com/primus/primus)

### Features:

-   [x] Real Time Collaboration
-   [x] Shareable Links
-   [x] Users on document
-   [x] HSBA color picker
-   [x] Rectangle shape
-   [x] Ellipse shape
-   [x] Shadow effects
-   [x] Sticky points
-   [x] Drag and drop tabs
-   [x] Structure panel
-   [x] Groups
-   [x] Solid fill
-   [x] Strokes
-   [x] Lockable elements
-   [x] Hidden elements
-   [x] Shadow effects
-   [x] Text
-   [x] Google Fonts
-   [x] Scroll bars

## Features Progress

[Trello](https://trello.com/invite/b/tAtFUG1o/837dc2a7dbb80ef8bd9c59add09e007f/drafting-canvas)

Contributions and feature suggestions very welcome!

Created by David Ireland
