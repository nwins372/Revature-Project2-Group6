# FoodieHub – UI Style Guide

## 1. Design Direction

FoodieHub uses a warm, welcoming restaurant-discovery aesthetic. The interface should feel appetizing and approachable rather than overly bright or highly saturated. Use a restrained three-part color balance:

- **60% – Base:** warm off-white page background.
- **30% – Surface:** muted neutral cards and content panels.
- **10% – Accent:** tomato red for important actions and selected states.

Use the accent sparingly. Food photography should remain the visual focus.

## 2. Color Palette

| Role | Color | Hex |
|---|---|---|
| Main page background (60%) | Warm off-white | `#F7F3ED` |
| Cards and secondary surfaces (30%) | Muted warm stone | `#E8E1D8` |
| Primary accent (10%) | Tomato red | `#D94A38` |
| Accent hover / pressed | Deep tomato | `#B9362A` |
| Main text | Dark charcoal | `#292724` |
| Secondary text | Warm gray | `#6F6A64` |
| Subtle borders | Soft taupe | `#D5CDC3` |
| White surface | Soft white | `#FFFEFC` |
| Success / availability | Muted herb green | `#477A50` |

### Color Rules
- Use `#F7F3ED` as the default page background.
- Use `#E8E1D8` for restaurant cards, filter panels, and secondary content blocks.
- Use `#D94A38` for primary buttons, active navigation, selected filters, and small emphasis details.
- Use `#292724` for headings and primary body text.
- Use `#6F6A64` for descriptions, metadata, and supporting labels.
- Use `#477A50` only for positive status information such as availability or delivery indicators.
- Do not introduce blue or yellow as competing theme colors.
- Avoid large areas of saturated accent color. The accent should remain approximately 10% of the visual composition.

## 3. Typography

Use a clean, readable sans-serif font such as **Inter**, **Poppins**, or the system sans-serif stack.

| Element | Style |
|---|---|
| Brand name | Bold, dark charcoal |
| Navigation | Medium or semi-bold, dark charcoal |
| Active navigation | Tomato red with a subtle underline or indicator |
| Page headings | Bold, dark charcoal |
| Section headings | Semi-bold or bold, dark charcoal |
| Restaurant names | Bold, dark charcoal |
| Descriptions | Regular, warm gray |
| Prices | Medium weight, dark charcoal |
| Metadata | Small, warm gray |
| Primary buttons | Semi-bold, soft white text |

Maintain a clear hierarchy and avoid using too many font sizes or weights.

## 4. Page Layout

Organize pages into clear sections with consistent alignment and spacing:

1. Header and navigation
2. Search and sorting controls
3. Main content
4. Footer

Use a centered Bootstrap `.container` for page content. Keep the overall layout spacious and avoid unnecessary visual clutter.

### Header
- Use a warm off-white or soft-white background.
- Place the FoodieHub brand on the left.
- Arrange navigation links horizontally on larger screens.
- Use dark charcoal for normal navigation links.
- Indicate the active page with tomato red.
- Keep any header search field neutral with a soft border.

### Search and Sorting
- Use a soft-white or muted-neutral search field.
- Include a search icon and clear placeholder text.
- Use tomato red for the main search action or selected sorting state.
- Keep secondary dropdown controls neutral with dark text and subtle borders.

## 5. Filter Sidebar

Use a muted warm-stone panel (`#E8E1D8`) with rounded corners and comfortable internal padding.

### Filter Components
- Filter heading: bold dark charcoal.
- Reset action: tomato red text.
- Price slider: muted neutral track with a tomato-red active track and thumb.
- Cuisine options: vertically stacked checkbox controls.
- Count badges: soft-white or slightly darker neutral backgrounds with warm-gray text.
- Rating controls: neutral by default; tomato red for selected states.

### Filter States
- Unselected controls should have subtle taupe borders.
- Selected controls should use the tomato-red accent.
- Keep labels dark and readable.
- Do not use the accent as a large background for the entire filter panel.

## 6. Restaurant Cards

Display restaurant results in a responsive Bootstrap grid. Use four columns on wide desktop screens when space allows, fewer columns on smaller screens.

Each card contains:
1. Food image
2. Restaurant name
3. Estimated delivery time
4. Price
5. Star rating and review count
6. View Menu action

### Card Appearance
- Background: muted warm stone (`#E8E1D8`).
- Text: dark charcoal.
- Rounded corners with a subtle shadow or border.
- Food image spans the card width and uses a consistent aspect ratio.
- Details use consistent internal padding.
- Align card content consistently so buttons line up across a row.

### Restaurant Information
- Restaurant name: bold dark charcoal.
- Delivery time: muted herb green icon and text.
- Price: dark charcoal or warm gray.
- Rating stars: tomato red or a restrained warm accent.
- Review count: small warm-gray text.

### Restaurant Images
- Use high-quality, appetizing food photography.
- Keep the dish as the focal point.
- Use consistent image dimensions and cropping.
- Never stretch or distort images.

## 7. Buttons and Interactive Elements

### Primary Button
Use for important actions such as **View Menu** and **Explore Restaurants**.

- Background: `#D94A38`
- Text: `#FFFEFC`
- Hover / pressed background: `#B9362A`
- Font weight: semi-bold or bold
- Rounded corners
- Comfortable horizontal and vertical padding
- Provide a visible keyboard focus state

### Secondary Button
- Background: transparent or soft white.
- Text: dark charcoal.
- Border: soft taupe.
- Use tomato red only for hover or selected states.

### Inputs and Dropdowns
- Background: soft white.
- Text: dark charcoal.
- Border: soft taupe.
- Focus border or focus ring: tomato red.
- Maintain clear labels and sufficient contrast.

### Pagination
- Center pagination beneath the results.
- Use neutral backgrounds for inactive pages.
- Use tomato red with soft-white text for the current page.
- Keep previous and next controls visually consistent.

## 8. Footer

Use a soft-white or muted-neutral footer separated from the main content by a subtle taupe divider.

Organize the footer into three columns:

### Brand Information
- FoodieHub brand name.
- Short platform description.
- Dark charcoal heading and warm-gray body text.

### Quick Links
- Section heading in dark charcoal.
- Links such as About Us, Contact, Privacy Policy, and Terms of Service.
- Use tomato red for hover or focus states.

### Social Media
- Section heading in dark charcoal.
- Use dark charcoal icons by default.
- Use tomato red for hover or focus states.

## 9. Spacing, Borders, and Shape

- Use Bootstrap spacing utilities consistently (`p-*`, `m-*`, `g-*`).
- Maintain even gaps between cards and sections.
- Give cards and panels comfortable internal padding.
- Use rounded corners consistently, generally 10–14px.
- Prefer subtle borders and shadows over heavy outlines.
- Align text, icons, and controls consistently.

Suggested starting values:
- Main content padding: 24–32px.
- Card grid gap: 20–24px.
- Card corner radius: 12px.
- Button corner radius: 10px.
- Search field height: approximately 48–52px.
- Header height: approximately 64–72px.

## 10. Responsive Design

### Desktop
- Show the full navigation.
- Keep filter sidebar beside the restaurant grid.
- Display four cards per row when the viewport allows.

### Tablet
- Reduce the restaurant grid to two or three columns.
- Reduce horizontal padding.
- Allow search and sorting controls to wrap.

### Mobile
- Use a compact or collapsible navigation.
- Stack search and sorting controls.
- Make filters collapsible or place them in a dedicated filter panel.
- Display one card per row on narrow screens and two when space allows.
- Keep buttons and inputs easy to tap.
- Prevent horizontal overflow.

## 11. Bootstrap Implementation

Use Bootstrap for layout, spacing, typography, responsive columns, cards, buttons, and form controls.

Use the palette above for custom theme colors. Bootstrap's default primary blue should not be used for FoodieHub's primary actions. If the application has a shared stylesheet, define reusable CSS variables:

```css
:root {
  --foodie-bg: #F7F3ED;
  --foodie-surface: #E8E1D8;
  --foodie-accent: #D94A38;
  --foodie-accent-hover: #B9362A;
  --foodie-text: #292724;
  --foodie-muted: #6F6A64;
  --foodie-border: #D5CDC3;
  --foodie-white: #FFFEFC;
  --foodie-success: #477A50;
}
```

Apply these variables consistently across pages and components. Do not rely on Bootstrap's default `text-primary` or `btn-primary` colors unless the Bootstrap theme has been configured to use the tomato-red accent.

## 12. Design Consistency

Every page should follow the same visual language:
- Warm off-white page backgrounds.
- Muted neutral cards and panels.
- Tomato-red primary actions and active states.
- Dark charcoal headings and body text.
- Warm-gray supporting text.
- Subtle borders and shadows.
- Consistent rounded corners.
- Reusable Bootstrap layout and component patterns.

**Overall principle:** Keep the interface warm, clean, and easy to navigate. Let food photography provide visual interest, use muted neutrals for structure, and reserve tomato red for the actions that matter.
