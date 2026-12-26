# Woodworks Studio

Model furniture using individual boards and rods in a WebGL 2 browser. **C** opens grouped cuts and **W** opens Workshop. Search Commands for the illustrated assembly guide.

## Collection workspace

**Projects** shows saved projects and their previews. Choose **Customize Koto** to size a media console, select oak, walnut or maple, and compare door profiles. Review the dimensions and choose **Create project** to open a new 13-piece model. Cancel leaves the workspace unchanged. Grooves and handles are illustrative. The cut list uses flat door blanks, and the doors are separate pieces.

**Design** opens the live model and inspector. Use the pieces tray below the model to select boards and rods. On a phone, switch between **Pieces** and **Properties**. Material swatches change the selected board. The material menu includes the full set of supported choices.

**Planning** opens grouped cuts. Select a group and choose **Locate in 3D** to see the matching pieces in the model. **Back to cuts** returns to the same group. **Workshop** tracks completed cuts and shows the assembly sequence. Use **Isolate piece** to inspect a concealed part. Printing the illustrated guide keeps your place in the assembly.

## Navigate the model

- Drag empty space to orbit. Choose **Pan** to drag anywhere, including over furniture. Press **Esc** or select Pan again to return to editing. Right-drag or Alt-drag pans temporarily.
- Scroll to zoom at the pointer. On a touchscreen, move two fingers together to pan or pinch to zoom. **Fit model** recentres the view.
- Drag a piece to move it with its attachments. To move separate pieces together, select them with the checkboxes and drag one of them. Hold Shift while starting a drag to move vertically.
- Use **M** or the ruler to show measurements and resize handles. Expand **Edges & corners** for rounding or **Attachments** for linked pieces.

## Plan a lumber purchase

Open **Planning → What to buy**. Set the saw kerf, maximum stock length and shop service. Expand each purchase to see its assigned piece IDs, finished dimensions and spare length. **Print / PDF** includes these instructions. Shop settings last for the current session.

Try opening `examples/F-One-2x4.json`. Four 600 mm pine rails need 2,409 mm with three 3 mm kerfs. One nominal 2×4 × 8 ft (actual 2,438.4 × 88.9 × 38.1 mm) leaves 29.4 mm before the final separation cut and trimming.

The planner minimizes purchased volume, breaking ties by board count, separately for each wood species and dowel diameter. It assumes clear, full-length stock from the North American sizes listed in the app. The first dimension runs along the grain. Each blank is crosscut separately and may be ripped or planed to size. **Crosscuts only** requires an exact cross-section. Parts outside the catalog get a custom quote line.

Identical cuts and groups of up to 12 mixed cuts are optimized exactly under those assumptions. Larger mixed groups use an estimated layout. The plan excludes side-by-side nesting, glue-ups, prices, defects and trim allowances. Confirm stock dimensions, service and tolerances with the supplier.

## Check a room

1. Choose **Audio cabinet** and open **Room** in Design. Choose **Try angled alcove** to place the cabinet 25 mm from W1. The second wall turns 45° for a 135° inside corner.
2. For a custom layout, use **Draw** to pick successive endpoints in plan or **Add wall** for exact entry. The path starts at (0, 0). Enter dimensions in millimetres. The first heading is measured counterclockwise from east. Subsequent turns are relative to the preceding wall. Choose which side faces the room. A closed path must be opened with **Remove last wall** before changing its shape.
3. Select a wall, set **Target gap**, and choose **Align**. Try 25, 0 and −5 mm for a gap, contact and overlap. East, North and Rotation position the entire assembly. In **3D**, drag to orbit. Furniture stays visible through walls.
4. **Apply** commits the room and pose as one undoable project edit. **Cancel** or Escape discards the draft. JSON transfers include the room. Wall edits never add cut pieces or assembly stages.

The editor supports one joined path of up to 100 vertical walls. Clearance measures signed distance to the finite room-facing surface. A negative reading means the model extends past that face, even if it is entirely behind the wall. Out of span means no piece spans that face within its height. The preview extrudes plan footprints and approximates curves with line segments. Horizontal rods and upright rounded profiles can appear squared off. Check tight fits and unmodeled obstructions on site.

## Try both screw methods

1. Open **Commands** and search for **New joinery example**. This creates a separate oak project with three boards. J01 is a straight joint through the overlay. J02 uses three pocket holes on the opposite face of the panel.
2. Choose **Joinery** in Design. For another project, use **Add joint** to select two touching boards. Rods are excluded. Compare the section and pattern. Select an individual hole to inspect the stepped bore, pilot, seat and tip. Use **Flip face** on J02 in the example to see an interference warning. Cancel to keep the original.
3. Edit the first offset, count, spacing or across dimension. Locations use the shared strip and direction shown in the editor. The suggested revision keeps your count. Only **Use revised layout** changes the draft, and **Apply** commits it. Resizing a board rechecks the saved pattern.
4. In Transform, use **Rotate connected pieces** for a quarter turn of the entire attached assembly. Drilling follows the selected faces. Deleting a board removes its fasteners. Undo restores both.
5. Open **Cut list** for machining by piece and hardware totals. **Print / PDF** includes cut groups. **Assembly guide** adds illustrated steps. In Workshop, the Assembly tab lists drilling at the stage when both boards are present. CSV retains the original 11 columns, one row per piece, excluding materials and hardware.

### Read a fit result

**Geometry · Fits** means the modeled path passed the implemented dimensional checks. **Does not fit** identifies a modeled conflict such as a protruding tip, insufficient engagement or interfering tool path. **Review** indicates missing or provisional guidance. Unresolved checks require acknowledgement before printing and are labeled Draft.

The supplied predevelopment document, fixture E, quotes [Kreg K4 manual, p. 5](https://www.kregtool.com/on/demandware.static/-/Library-Sites-RefArchSharedLibrary/default/dw1618c780/manuals/K4_2025.pdf#page=5). Its 3/4 in stock and setting correspond to a 1-1/4 in pocket screw. The calculation uses 19.05 mm and 31.75 mm. Only this chart case is included. The [DIN 7996 reference](https://www.fasteners.eu/standards/DIN/7996/) identifies the straight family. External reference access was denied during development. Head, thread, tip, drill envelope, clearances and minimum engagement use provisional Studio assumptions. Even geometrically successful catalog matches retain **Review**. Compare against your actual hardware, jig and test pieces. No load rating, structural approval or machine instructions are provided.

## Example files

Use **Open project file** on the JSON files under `examples/`. A is the audio cabinet, B is the blank-start bench with square rear corners, C is the oak rod table, D is the angled alcove and E is the two-method drilling example. Each opens as an independent copy.

## Run and build

Use Node.js 22 or newer. Run `npm ci` and `npm run dev` (port 5173, configurable with PORT). The server exposes only the application page, scripts and styles.

Run `npm run build` to create **dist/Woodworks-Studio.html**. This single file contains the renderer, fonts and application. It does not need a server or an internet connection. The development page and standalone file may use different browser storage. Use **Save file** to transfer a project, then **Open project file** to add it as a separate copy. Keep dated backups. There is no cloud sync.

Run `npm test` to rebuild and run the unit and Playwright suites. Test files run serially so browser workers do not compete for software WebGL resources on smaller machines. The browser tests serve the standalone page in memory. Set CHROMIUM_PATH to a Chromium executable or install one with `npx playwright install chromium` if /usr/bin/chromium is unavailable.

## Collection implementation

The Collection palette and shared controls live in `src/collection.css`. The shell, model editor, planner and builder have separate stylesheets loaded by `index.html`. The Koto project factory and its preview live in `src/collection-console.js`. Project creation uses the existing workspace format and leaves saved projects intact.

`tests/collection-console.test.js` checks geometry, contact faces, material and profile choices, preview drawing and stock planning. `tests/collection-ui.test.js` checks computed styles, viewport fit from 320 to 1440 pixels, project creation, planning and Workshop persistence in Chromium.

## Development notes

This first iteration uses the supplied Woodworks Studio 2 HTML as its source. The original bundled Three.js code and application share a closure in src/studio.js. The source has been formatted but retains the bundle's abbreviated identifiers. Search for woodworks.study.v3, projectImportError, readMeasurement, renderCutList and renderWorkshop to locate the main workflows. HTML, styles and build tools are separate. Preserve the bundled licenses when redistributing.

The planning tracker IDs in tests/studio.test.js cover storage failure and recovery by download (P02), JSON transfer and rejection (P03–04), fractional radii (G04), Workshop identification and progress (W04–05). The disc test also checks the printable material and radius fields. Browser tests use desktop and narrow Chromium viewports. Physical phone and paper checks remain outstanding.

Room geometry and alignment live in `src/room.js`, with the preview in `src/room-view.js` and draft editing in `src/room-editor.js`. The geometry tests and browser workflows cover E01–05. The joint solver, provisional hardware rules, editor, viewport and reports are separate scripts under `src/`. See `tests/joints.test.js`, `tests/catalog.test.js` and the J01–06 browser test. The present overlap and contact checks do not establish structural strength or fastener suitability.
