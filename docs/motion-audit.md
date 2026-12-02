# Motion audit and restoration

Updated: 2026-11-21

## Scope

This audit covers the shared template pages: Work, About, Awards, Travel, Photos and Tools. Content, media and layout are frozen.

## Audit list

| Motion system | Status before restoration | Action |
| --- | --- | --- |
| Template hero entrance | Normal | Kept GSAP word, eyebrow, title and intro sequence |
| Work/Travel/Photos/Tools card reveal | Normal | Kept ScrollTrigger card entrance |
| Awards certificate reveal | Normal | Kept batched staggered reveal |
| About bio and Reports reveal | Normal | Kept section-specific ScrollTrigger timelines |
| Project media hover | Normal | Kept image/video scale and subtle distortion |
| View/Read/Get reveal control | Normal | Kept pill expansion and rolling-label sequence |
| Menu, Ask Mia AI and Spotlight | Normal | Kept panel transforms, opacity and keyboard controls |
| Page transition | Normal | Kept View Transition progressive enhancement |
| Template footer entrance | Missing | Restored a staggered ScrollTrigger reveal |
| Footer email CTA hover | Missing | Restored lift, disc rotation and arrow counter-rotation |
| Footer navigation hover | Missing | Restored lift and foreground/background inversion |

## Accessibility rule

All restored effects remain disabled under `prefers-reduced-motion: reduce`. This is intentional accessibility behavior, not an animation failure.
