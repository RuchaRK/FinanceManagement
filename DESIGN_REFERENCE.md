# Design reference (from Figma)

Figma page "Style & Component" (node 0:1). This is the spec for Day 3 and Days C1 to C4. Read it, then build the tokens yourself.

## Colors (green theme, used by the screens)
| Token | Hex | Use |
|---|---|---|
| Green-Dark | #1E4841 | primary buttons, dark card, sidebar accents |
| Green-Light | #BBF49C | highlights, badges, chart bars |
| Green-BG | #ECF4E9 | soft green backgrounds, table header |
| Black | #242E2C | main text |
| Gray-30 | #6B7271 | secondary text |
| Gray-20 | #BCBEBD | placeholder, disabled |
| Gray-Line | #E5E6E6 | borders |
| White | #FBFBFC | text on dark |
| Red | #F73541 | error, negative amounts |
| Red-Light | #FDCED1 | error badge background |
| Yellow | #F2B007 | warning, pending |
| bg | #FAF6F5 | page background |
| bg-subtle | #FAFAF8 | subtle sections |
| surface-default | #FFFDFC | cards |

Semantic names also exist: on-surface-primary #1A1615, on-surface-secondary #66615E, on-surface-tertiary #B8B1A9, border-default #E4E2DD.

**Blue palette:** the "Color" frame has a separate blue palette (Blue-00 #3384C6, Blue-10 #43ABFF, Blue-20 #B9E0FF, Blue-Subtle #E8F5FF, Red #FF434E, Gray-30 #333E47, Gray-20 #757D83, Gray-10 #B3B7BA, Gray-BG #F2F3F4, Black #000E19). The components and screens use green, so treat blue as an alternate theme. Decide whether to build theme switching (CSS variables make it easy) or skip it.

## Typography
Font: **Urbanist** (Google Fonts). Letter spacing 0 everywhere.

| Group | Sizes and weights | Line height |
|---|---|---|
| Headings H1 to H4 | 32, 28, 26, 24 px, SemiBold or Bold | 1.1 |
| Headings H5, H6 | 22, 20 px, Bold or ExtraBold | 1.2 |
| Title | 18 (SemiBold, Bold); 16, 14, 12, 11, 10 (Regular, SemiBold, Bold); 9, 8 (Regular) | 1.2 to 1.35 |
| Body | 16, 14, 12, 11, 10 px, Regular, SemiBold, Bold | 1.54 (16, 14), 1.64 (12 and below) |
| Button | 14, 12, 10 px, Medium or SemiBold | 1 |

Day C1 goal: turn these into a small set of CSS classes or variables, not 60 separate ones. Group them (heading, title, body, button) and pick the sizes the screens really use.

## Components in the Figma
Badges, Breadcrumbs, Button, Card, Forms, Chart, Calendar, Item (list rows), Nav (sidebar), Pagination, Table, plus a notification toast.

| Library day | Figma components |
|---|---|
| C1 | Colors, typography |
| C2 | Button (variants, icon, group), form inputs, search |
| C3 | Badges, Card (statistic, dark bank card), Item rows |
| C4 | Table, Pagination, Nav, Breadcrumbs |
| Later | Chart (Recharts), Calendar, notification toast (Day 18) |

## Figma frame ids (for `check`)
Color 1:2237 · Typography 1:298 · Element 1:365 · Component 1:828 · Colors swatches 1:136 · notification 522:18792
