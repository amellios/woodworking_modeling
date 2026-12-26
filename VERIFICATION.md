# Woodworks Studio verification

## Collection redesign

The Collection pass ran 60 checks with zero failures or skips on Linux using Node 24.22.3 and Chromium 156.0.8078.79. Run `npm test` to rebuild the standalone app and repeat the suite.

- Five Koto tests cover cabinet geometry at three widths, attachment contacts, project serialization, stock planning and preview options.
- Three browser tests check the Collection layout from 320 to 1440 pixels, project creation through Workshop progress, and highlighted assembly images with print and cancel behavior.
- The 52 existing checks include model editing, touch controls, storage failures, file round trips, room geometry, joinery, cut grouping and purchase planning.

The browser assertions sample layout, style and interaction states. They do not compare every pixel with a reference image or verify fabrication tolerances.

## Previous release checks

The release pass ran 43 tests with zero failures or skips using Node 24.22.3 and Chromium 156.0.8078.79 on Linux. The last adjustment rounded displayed straight-bore depths to six decimals. The catalog, joint solver and end-to-end two-method workflow passed again after that adjustment.

| Tracker area | Evidence |
|---|---|
| P01–05 | Blank projects, duplication, local persistence, simulated quota failure, JSON import and rejection, panel and keyboard behavior |
| G01–05 | Piece IDs, unit conversion, handle cancellation, local corner limits, disc round trip and rod conversion |
| A01–05 | Snapping, dual shelf supports, connected changes, undo and draft printing for invalid contacts |
| C01–05 | Material grouping, kerf boundaries, 11-column CSV escaping, PDF profile and material checks |
| W01–05 | Stage sequencing and images, piece ID references, mobile progress and invalidation after edits |
| E01–05 | Open and closed paths, shared corners, signed turns, invalid crossings, finite wall clearance, JSON transfer |
| J01–06 | Two-method example, sizing and interference checks, face flip, explicit layout revision, rotation and stage reporting |

The browser tests load the standalone HTML through a local in-memory HTTP route. Direct file navigation was blocked by the managed browser. Independent review used desktop and 390 px mobile Chromium layouts. All five example JSON files were loaded into the built app and compared with the saved project data. Print checks included PDF output, illustrated stage images and the visibility of draft labels. The sample guide illustrates how Studio reports provisional rules.

## Outstanding physical validation

- Compare the model with real stock, the selected screw family, jig, drill bit and tool clearance on scrap. The catalog assumptions are provisional. No structural or strength verification is included.
- Test file transfer and Workshop use on physical Android and iOS devices. Confirm paper output on the intended printer. Other browsers and devices have not been certified.
- Check real room measurements and obstructions separately. The room display uses simplified profiles and shows furniture through walls.
