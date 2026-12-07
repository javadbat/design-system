import{i as e}from"./preload-helper-CT_b8DTk.js";import{t}from"./iframe-BR1RkrS3.js";import{d as n,f as r,j as i,y as a}from"./blocks-DSM7e23T.js";import{t as o}from"./mdx-react-shim-BPJq4J3A.js";var s,c=e((()=>{s=`# Changelog

## [2.7.0] - 2026-12-07

### Added

- add \`double\` attribute to \`jb-icon-check\` with check and uncheck animation

## [2.6.0] - 2026-09-27

### Added

- Added \`jb-icon-check\`, a check-mark icon that reuses the shared 1024-unit view box, stroke weight, size variants, and color variants. Its mark keeps the 45° shape of the \`jb-checkbox\` check mark.
- Added the \`isChecked\` property, the reflected \`unchecked\` attribute to \`jb-icon-check\`. The mark is drawn in two strokes like a hand-written check (short stroke, pause at the corner, long stroke) with press feedback, and is erased back to nothing; both animations end in an instant when the user prefers reduced motion.

## [2.5.0] - 2026-09-10

### Added

- Emit \`init\` after connection setup in expand and refresh icons so grid React wrappers can defer props until initialization finishes.

## [2.4.0] - 2026-09-03

### Changed

- Made custom-element module evaluation SSR-safe by extending \`JBBaseComponent\` where needed and registering elements through the shared \`defineWebComponent()\` helper; raised the minimum \`jb-core\` version to \`0.35.0\`.

## [2.3.0] - 2026 - 08-15

### Changed

- Updated component color defaults to use the shared semantic content and surface tokens.
- Migrated every icon to the shared SSR-safe \`JBBaseComponent\` and guarded custom-element registration so icon modules can be imported without browser globals.
- Updated the minimum \`jb-core\` dependency to \`0.34.0\` and externalized its runtime entry points from icon bundles.

### Added

- Added \`jb-icon-plus\` and \`jb-icon-minus\` for number input controls.

## [2.2.0] - 2026-07-31

### Added

- Add \`round\` property to \`jb-icon-triangle\`

## [2.1.0] - 2026-07-30

### Added

- Added the opt-in \`jb-icons/react\` entry with React JSX declarations for all
  exported icons, including shared attributes, icon-specific properties, and
  element-specific ref types.
- Added an interactive Storybook Spin example for arrow, arrow-tailed, and
  triangle icons with direction, slider, and angle preset controls.
- Added Storybook Overview, Readme, and Changes documentation pages.

### Changed

- Changed \`spin\` on arrow, arrow-tailed, and triangle icons to be an absolute
  rotation from the configured original direction. Setting \`spin\` to \`0\`
  restores that direction regardless of previous values.
`}));function l(e){return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:`Components/JBIcons/Changes`}),`
`,(0,d.jsx)(n,{children:s})]})}function u(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;e((()=>{d=t(),o(),a(),c()}))();export{u as default};