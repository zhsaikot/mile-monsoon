# mile-monsoon

[Play on GitHub Pages](https://zhsaikot.github.io/mile-monsoon/) · [Lightweight mode](https://zhsaikot.github.io/mile-monsoon/?lite)

A browser prototype of Chapter 1, River to Ridge. Play in a WebGL 2 browser. Sound is off until enabled. No server-side game logic, accounts, analytics, premium services or runtime asset providers are required.

## Play

Choose **New Journey** or **Free Drive**. Both share one local save slot. Use Settings → Save management to export before starting another trip. Progress is saved at interactions, on pause, periodically and overnight. Local data is specific to your browser and site address.

- Open **Settings → Vehicle** at the title screen or on pause. The arrows and selector change the preview and save your choice on this browser. Resume without losing your current position, fuel or load. Choose the Tamar 4×4, Mercedes-AMG G 63 adaptation, custom Jeep Wrangler, Sport Sedan, Executive Sedan, 1990s Sedan or Kei Canopy Truck. The vehicles share driving physics and engine sound. Passing traffic in 3D is ambient, with lane avoidance and no collision damage. Lite uses simplified overhead vehicle icons.
- W/S and the up/down arrows accelerate, brake and reverse. A/D or left/right steer. Hold Space for a full stop. L toggles low range. H toggles lights.
- Press E at rest to exit. Walk with WASD relative to the camera, hold Shift to run, drag to orbit, press V to reverse the view, and press E near a person, bench or the vehicle. Interact again while seated to drink or stand up.
- Find a boat on the Surma, the Piyain at Jaflong, the Dhalai at Sada Pathor, in Ratargul, at Lalakhal or on Hakaluki Haor. Follow the Blue boat arrow to the timber landing. Press E or tap Board boat. W/S move forward and reverse, A/D turn, and Space or Stop brakes. Follow Road bank to a safe stretch on the road side and stop for Go ashore. Press E or tap to land. Each river has a separate boat that stays where you leave it. The six boating areas are separate and the vehicle stays parked.
- C cycles driving views or downloads a picture on foot. M opens the map. Esc pauses. The backpack contains provisions, the vehicle charger and lighting. Pause lets you switch between a mint T-shirt and a pinstripe blazer. It also has recovery and save controls.
- On touchscreens hold the direction buttons with separate fingers. P brakes. On foot use the joystick, Run and ↻. Tap the context prompt to interact. Enable auto throttle in Settings to expose its toggle.
- At Surma Ghat, Pial is left of the vehicle. Nazma Parvin is on the right. At the tea estate buy a drink, then walk north to the bench. Najmush Sakib on the opposite side offers a parcel. Keep straight at the ridge for the muddy shortcut or follow the pavement right. Rana Shanto takes deliveries on the left at Jaintapur Bazar. Stop by Jaflong and continue north to Bichanakandi Camp. Set up the tent, then interact again to sleep. Optional favors can be skipped.

## Clock and route

One hour of active play covers 24 in-game hours. Each displayed minute takes 2.5 seconds, including when parked, walking, seated or rowing. Menus pause the clock. The counter advances after 23:59 and the scene stays dark until dawn. Sleeping at camp skips to the next 06:45. Two showers move through the valley each day, alongside the rain on the ridge.

The fictional 6.4 km route continues beyond Bichanakandi Camp at 1.77 km. The distances below are map markers, not real travel distances. Park on the left heading north, walk up to the visitor sign and press E or tap its name for a diary activity, a photo or a fuel refill. Fuel costs 220 in Journey mode and is also available at camp. Free Drive has unlimited fuel. At either end, stop facing the striped barrier and use **Turn around** to drive back. M opens the full route map.

| Map marker | Stop | Look for |
| --- | --- | --- |
| 2.50 km | Bholaganj Sada Pathor | Pale rocks on the Dhalai, with a boat 6 m north of the sign |
| 3.35 km | Ratargul | Flooded forest with 185 trees, low branches and a boat 6 m south of the sign. Turn between the trees to explore the side channels. |
| 4.30 km | Lakkatura | Tea rows and a red-roofed pavilion |
| 5.25 km | Lalakhal | Sari River and painted boats |
| 6.35 km | Hakaluki Haor | Bamboo fishing nets, birds and a landing |

## Explore Sylhet

The route compresses locations from the Sylhet region into a fictional drive. Follow the left shoulder past Pial to find Keane Bridge, Ali Amjad’s clock and boats on the Surma. Look for Bengali signs to unlock diary entries. Pick leaves past the bench at Malnicherra for a free brew from Anila. Try seven-layer tea there and satkora curry at Jaintapur Bazar. Look for the Piyain river stones before the Jaflong bench. Walking is limited to the route and adjacent terrain.

## Run or host

Use Node 24 and npm. Run `npm ci` then `npm run dev`. Run `npm run build` to regenerate dist and `npm run preview` for a production-style localhost server. Serve the contents of dist on HTTPS or localhost, including sw.js and the licenses directory. Opening index.html from the file system will not work. The first successful service-worker installation downloads the static files. Keep the page open until installation finishes. Offline storage can be evicted by the browser.

## Evidence and limits

`npm run check` checks TypeScript. `npm test` steers the fixed-step simulation along both centerlines and checks the new road in both directions, braking, reverse, recovery, resource transactions, duplicate parcel rewards and save parsing. It measured 1,868 m paved and 1,799 m via the track. These are simulation results.

With the production preview on port 4173, `npm run browser` runs Playwright against the built game. Set CHROMIUM to the local Chromium executable if different from /usr/bin/chromium. The script disconnects networking after installation and uses prepared IndexedDB positions to exercise interactions. It does not drive the entire route through the UI. Headless SwiftShader timing is not a real device benchmark.

This slice uses seven vehicle models, texture-mapped roads, layered foliage cards, procedural buildings, fixed-step kinematic handling, height-based wheel placement, simplified collision boundaries and camera overlays. It lacks full rigid-body suspension, a detailed cockpit and motion capture, NPC schedules, Bangla translation, a second chapter and broader device validation. The painted title screen illustrates the setting. The live 3D view has a different level of detail.

## Graphics

The waterways use sloping terrain, moving water normals, planar reflections and boat wakes. The 3D view uses a beveled 4×4 body, treaded tires, metallic paint, tinted glass and warm sunrise lighting. The asphalt material combines normal and roughness maps with variable wetness. Foliage uses layered alpha-tested textures and distance culling to contain the drawing cost. Switch to Low under Settings to reduce resolution and disable shadow maps. Use [3D mode](https://zhsaikot.github.io/mile-monsoon/?3d) to request 3D even on a software renderer with WebGL 2. Software rendering may be slow. Use [Lite mode](https://zhsaikot.github.io/mile-monsoon/?lite) for the overhead view.

Ziaul Hasan Saikot has two outfits in the pause menu. The cast uses a single continuous head surface per model. Each row in `src/profiles.json` gives the portrait Y, center X and radius in thousandths of an atlas cell, then 41 front depths in millimetres. These profiles were fitted offline to the illustrated portrait atlas using [MediaPipe Face Mesh](https://github.com/google-ai-edge/mediapipe) and smoothed into the scalp, temples and jaw. No face tracking, camera permission or external model download is needed during play.

## Asset sources

- [Poly Haven](https://polyhaven.com/license) CC0 textures converted to WebP. [Asphalt 02](https://polyhaven.com/a/asphalt_02) supplies road color, OpenGL normals and roughness. The other materials use [Grass Path 2](https://polyhaven.com/a/grass_path_2), [Brown Mud Leaves 01](https://polyhaven.com/a/brown_mud_leaves_01), [Rock Face 03](https://polyhaven.com/a/rock_face_03), [Corrugated Iron](https://polyhaven.com/a/corrugated_iron), [Weathered Brown Planks](https://polyhaven.com/a/weathered_brown_planks), [Gravelly Sand](https://polyhaven.com/a/gravelly_sand) and the tonemapped [Spruit Sunrise](https://polyhaven.com/a/spruit_sunrise) environment.
- Stylized character atlas based on supplied references, dawn panorama and two transparent vegetation atlases generated with OpenAI ImageGen.
- Title illustration generated for this game with OpenAI ImageGen. The Tamar and Wrangler geometry, landscape, signs and UI composition were made for this project. See [vehicle credits](public/licenses/vehicles.txt) for the supplied vehicles and adaptations.
- Eight active optional nonmusical Sound clips generated for this game and converted to MP3. Files 0, 1 and 2 supply engine, woodland/river and rain respectively. Clips 3, 4, 6, 7 and 8 supply road and gravel tire noise, door, water and loaded engine sounds. The old footstep loop is disabled. No soundtrack.
- Three.js (MIT), Lucide (ISC and MIT), Manrope, Barlow Condensed, IBM Plex Mono and a Noto Sans Bengali subset (SIL Open Font License). The distribution includes notices under licenses.

A pre-upgrade headless Chromium run used a 640 × 380 touch viewport on Low, with SwiftShader. A 24-frame sample at camp gave a p95 of 183.3 ms. No uncaught page errors occurred in that run. Actual mobile and hardware-accelerated desktop frame budgets remain unverified.

## Single-file edition

Open Mile-and-Monsoon.html in a browser with JavaScript enabled. It embeds graphics, audio and code. WebGL 2 uses the 3D view. Browsers without WebGL 2 and recognized software renderers get an overhead view. The hosted edition also accepts ?lite to force this view. Local save availability depends on browser storage permissions.

## Publish to GitHub Pages

GitHub Pages serves the root of the gh-pages branch. The main branch holds source and the matching docs build. Relative asset URLs support the project subdirectory.

If an older saved menu cannot start, open [play.html](https://zhsaikot.github.io/mile-monsoon/play.html) on the same browser and choose Continue. The recovery page shares the original IndexedDB save. Keep the compatibility modules generated by cache.js and pages.js so old tabs can find this page.

After making changes on main, run the following with Node 24 and Git. Review the generated docs changes before committing. The publish step creates a new commit on top of the current gh-pages history.

```sh
npm ci
npm run pages
git add docs
# Stage your source edits too, then review the staged files.
git diff --cached --stat
git commit -m "Update game and Pages build"
git push origin main
git fetch origin gh-pages
release=$(git commit-tree HEAD:docs -p origin/gh-pages -m "Publish $(git rev-parse --short HEAD)")
git push origin "$release:refs/heads/gh-pages"
```

## Driving audio

The game uses signed speed and the same accelerator, reverse and brake inputs as vehicle physics. A four-speed automatic model estimates RPM and uses separate upshift and downshift thresholds. RPM controls pitch. Engine load changes the gain of the exhaust recording. Tire noise follows wheel speed, surface and braking. The engine clips are steady recordings with overlapping loop endpoints. The 840 RPM idle, ratios and load curves are gameplay tuning choices.

References include the [MathWorks generic engine model](https://www.mathworks.com/help/sdl/ref/genericengine.html) for throttle and speed and [MDN AudioParam smoothing](https://developer.mozilla.org/en-US/docs/Web/API/AudioParam/setTargetAtTime) for gain and pitch ramps.
