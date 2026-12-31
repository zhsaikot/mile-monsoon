# Vehicle contact preview

The old traffic positions were animation-clock driven. The 3D renderer shifted vehicles away from the driver and Lite suppressed close vehicles. The preview replaces both with a bounded fixed-step nearby traffic simulation. It uses approximate per-vehicle oriented hulls, swept contact, gradual lane braking, mass-based momentum transfer, glancing lateral inertia, and contact-episode deduplication. The driver can reverse away. Visuals use isolated mesh copies for local panel deformation and scratch/fracture marks, and original synthetic short impact audio (no external crash recording). Reduced Motion still disables camera shake; FX volume and mute remain respected.

This is an arcade-friendly rigid-body approximation, not manufacturer crash data, a soft-body simulation, or a damage model for pedestrians. Traffic's lane movement and damaged meshes share simulation state in both renderers. Story mode applies the existing condition field only for significant contact. The existing workshop and new one-click Roadside Repair use the same 160-credit Story price; the HUD control appears when damaged and the pause-menu action is available anywhere, even before Story gates open. Free Drive repair is free, and Free Drive has no collision condition penalty. Cosmetic dents are session-local and reset on repair, a vehicle change or relaunch; old save schema and photo records remain unchanged.

## Verification

- `npm run check`, `npm test`, `npm run build`.
- Automated new tests: safe lane pass, swept narrow-hull contact, low-speed hit, heavier head-on hit, glancing hit, recurring contact deduplication, reverse-away, Free Drive no penalty, old save restoration, isolated geometry damage and repair.
- Optional browser test on a local Vite server at port 5183: `mkdir -p scratch && CHROMIUM=/path/to/chromium node collision-preview.mjs`; repeat with `MODE=lite`. Uses disposable test state and renders a passing encounter, light contact and heavy impact.
- Physical mobile GPU performance has not been measured. No production publishing is part of this preview.
