# Tianxing Ji

[English](https://tianxingji.github.io/) · [中文](https://tianxingji.github.io/?lang=zh) · [日本語](https://tianxingji.github.io/?lang=ja)

Interactive graphics, web tools and data projects by Tianxing Ji, based in Osaka. The site runs entirely in the browser. It has no third-party scripts, forms that submit user data, or analytics.

## Graphics

- [Toon Tree](https://tianxingji.github.io/graphics.html?scene=tree) · Drag to orbit, change the branching angle or inspect the skeleton. [Wireframe view](https://tianxingji.github.io/graphics.html?scene=tree&mesh=1) shows the actual triangles in the tree and island. Copy the page URL to share the current model settings and viewpoint. The [original C++ project](https://github.com/TianxingJi/Toon-Tree) was a team effort at Brown. I implemented the 3D L-system interpreter, transforms and snow particles.
- [Unstable Fluids](https://tianxingji.github.io/graphics.html?scene=fluid) · Move the block through two streams of smoke or [explore the vorticity field](https://tianxingji.github.io/graphics.html?scene=fluid&view=curl). The browser experiment isolates a 2D version of the moving boundaries I implemented for [3D Stable Fluids](https://github.com/TianxingJi/3D-Stable-Fluids), a project by the Unstable Fruits team.
- [Kinetic studies](https://tianxingji.github.io/motion.html) · Orbit three parametric objects, compare finishes and export a frame.
- [Lantern Passage](https://tianxingji.github.io/lantern.html?lang=en) · Place buoys to steer a sailboat through the lights. The six puzzles use routes computed by [my Java pathfinder](https://github.com/TianxingJi/2d-game-engines-2024-TianxingJi/blob/49821742304996985c673855f45f7110f41927ca/engine/pathfinding/AStarPathfinder.java). The new game rules, artwork, interface and tests were made with AI assistance. Try the [last crossing](https://tianxingji.github.io/lantern.html?level=6&lang=en).

[Download the graphics portfolio](https://tianxingji.github.io/graphics.pdf) · [Browse the software portfolio](https://tianxingji.github.io/selected-work.pdf)

## Web, data and software


- [Packaging calculator](https://tianxingji.github.io/quote.html) · Compare a 499-box order with 500 boxes to see how an all-units discount works.
- [Invitation generator](https://tianxingji.github.io/invitations.html) · Export numbered PNGs in a ZIP file, including two sample guests with the same name.
- [Framefile](https://tianxingji.github.io/framefile.html) · Compare [two ways to save an ad](https://tianxingji.github.io/framefile.html?task=1) without losing the active filters. The twelve vector illustrations and all data are fictional. This independent prototype was made with AI assistance. Reloading resets the boards.
- [Evening Shift](https://tianxingji.github.io/evening-shift.html) · Flip the illustrated record between weddings and [brand events](https://tianxingji.github.io/evening-shift.html?side=b). English, Japanese and Chinese are available. This fictional Osaka studio and its artwork are an independent project made with AI assistance. The inquiry preview uses sample options only. It sends no messages, checks no calendars and makes no bookings.
- [The Outfit Edit](https://tianxingji.github.io/outfit.html) · Pin and restyle wardrobe pieces in a local prototype.
- [Parcel review](https://tianxingji.github.io/#parcels) · Adjust the tolerance on 120 synthetic scans. A one-gram change from 25 g to 26 g changes the review count from 13 to 11.
- [StudyChick](https://tianxingji.github.io/#study) · See a sample flashcard and the offline review workflow.
- [Pathfinding](https://tianxingji.github.io/#engine) · Add obstacles to an interactive A* grid. The original Java project is linked from the demo.

The calculator, invitation and parcel demos use fictional data. Some demos and visuals were created with AI assistance. The two graphics studies are new browser implementations of ideas from the original team projects.

## Run locally

Open `index.html` in a current browser or serve this directory with `python3 -m http.server --bind 127.0.0.1`. There is no build step.

The home page uses plain HTML, CSS and JavaScript. `forms.js` draws a procedural surface only when its orientation, shape or size changes. `projects.js` contains the translated UI and project interactions. The graphics page uses two small JavaScript renderers. The 3D tree in `grove.js` redraws when the view or geometry changes. A separate layer animates particles. In `flow.js`, a staggered grid carries two colors around a moving solid. The optional `plume.bin` file stores a deterministic starting frame for quick loading over HTTP. If it is unavailable, the smoke starts from rest. Simulations stop when the scene is out of view and respect reduced motion preferences.
