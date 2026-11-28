# Professional design refresh

28 November 2026. User asked for a more visually engaging professional side, stickers/images, and removal of the circular hero graphic.

## Design system and implementation

Editorial engineer's sketchbook: paper #f5f3ec, forest #254b40, rust #a84d2e, mustard #e6bc68. Existing Instrument Serif and DM Sans typography are retained; local Kalam supplies handwritten notes. Open project rows and four skill columns preserve the information architecture. Restrained cream-edged Lucide stickers identify research, diagrams, voice, hardware and planned biomedical work. Decorative elements are aria-hidden and never replace link/button labels.

The hero illustration was generated with built-in ImageGen and saved to public/art/professional/engineers-desk.png (transparent PNG, approximately 2 MB). It depicts a fictional workspace and is not an ownership or implementation claim. No moons, portrait, circular monogram or invented credential badges are included. CSS graph paper sits behind the image without tinting it. Hover motion respects the existing reduced-motion rule.

## Visual review and intentional adaptations

Three ImageGen references guided the hero, work/tools section, and closing section. Hero reference: exec-29d67ae9-e865-44c9-a7bc-ada9d7293974.png; work: exec-d5772d9c-0445-4e4d-80a6-fbdd98e4617f.png; closing: exec-8990b671-b7d4-41b3-89a1-b416a7cd8b40.png. Originals are retained under the Codex generated_images directory for this chat.

Comparison criteria: headline hierarchy and rust italic emphasis; matching warm paper/forest palette; separate transparent desk art; cream-edged project stickers; open row/skill-column rhythm; green Multiverse band; and contact link alignment. IAB screenshots at 1536x1024 were compared with the references through view_image, with narrower responsive checks.

Intentional adaptations: retain the existing narrow Instrument Serif and compact navigation instead of the generated reference's heavier serif and oversized controls. The separately generated desk arranges the same objects differently. Lucide line icons remain crisp and consistent instead of imitating raster hatching. Reference-generated project summaries and skills are not sources: the original verified repository copy is retained verbatim. Unrequested mountain/bridge scenery and duplicate contact copy in the closing concept are omitted. Thus these are faithfully implemented design-direction references, not claims of pixel-identical reproduction.

## Verification

Four routes at 320, 390, 768, and 1280px: no document overflow, no monogram element, no broken image. Desktop and phone screenshots inspected. The project filter narrows to TrolleyMakers, opens the case study, and returns to work. The homepage Multiverse link enters Storybook, Explore opens its full world, and Professional returns correctly. Browser console inspection reported no errors. No physical-device Safari or measured mobile-performance claim is made.
