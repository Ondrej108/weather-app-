# Front-end Style Guide

## Layout

The designs were created to the following widths:

- Mobile: 375px
- Desktop: 1440px

> 💡 These are just the design sizes. Ensure content is responsive and meets WCAG requirements by testing the full range of screen sizes from 320px to large screens.

## Colors

### Neutral

- **Neutral 900**: hsl(243, 96%, 9%)
- **Neutral 800**: hsl(243, 27%, 20%)
- **Neutral 700**: hsl(243, 23%, 24%)
- **Neutral 600**: hsl(243, 23%, 30%)
- **Neutral 300**: hsl(240, 6%, 70%)
- **Neutral 200**: hsl(250, 6%, 84%)
- **Neutral 0**: hsl(0, 0%, 100%)

### Orange

- **Orange 500**: hsl(28, 100%, 52%)

### Blue

- **Blue 500**: hsl(233, 67%, 56%)
- **Blue 700**: hsl(248, 70%, 36%)

## Typography

### Body Copy

- Font size: 18px

### Font

- Family: [DM Sans](https://fonts.google.com/specimen/DM+Sans)
- Weights: 300, 500, 600, 600i, 700

- Family: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque)
- Weights: 700

> 💎 [Upgrade to Pro](https://www.frontendmentor.io/pro?ref=style-guide) for design file access to see all design details and get hands-on experience using a professional workflow with tools like Figma. The design file for this challenge also includes a design system and tablet layout to help you build a more accurate solution faster.

/\* ========================================

1.  CITY SEARCH OPTIONS
    ======================================== \*/

.city-option {
padding: 12px 16px;
cursor: pointer;
}

.city-option:hover {
background: var(--card-hover);
}

/_ ======================================== 2. SEARCH LOADING
======================================== _/

.search-icon {
display: none;
}

.search-icon.is-searching {
display: flex;
align-items: center;
justify-content: center;
gap: 10px;
}

/_ ======================================== 3. WEATHER LOADING
======================================== _/

.loading-icon {
display: none;
}

.loading-icon.is-loading {
display: flex;
align-items: center;
justify-content: center;
gap: 10px;
}

/_ ======================================== 4. DAILY FORECAST OPTIONS
======================================== _/

.day-option {
padding: 12px;
border-radius: 10px;
background: var(--card);
text-align: center;
cursor: pointer;
}

.day-option:hover {
background: var(--card-hover);
}

.day-option.active {
background: var(--card-light);
outline: 2px solid var(--accent);
}
