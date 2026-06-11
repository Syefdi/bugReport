# UI Redesign Testing Checklist

## Hover Effects Testing

### Buttons
- [ ] Primary buttons have background color change + lift effect on hover
- [ ] Secondary buttons have background/text/border color change on hover
- [ ] Text buttons have opacity and background change on hover
- [ ] Disabled buttons do not have hover effects

### Table
- [ ] Table header cells have background change on hover
- [ ] Table body rows have subtle background highlight on hover (#f9f9f9 light, #1e1e1e dark)

### Cards
- [ ] Stat cards have lift effect (translateY(-2px)) and enhanced shadow on hover
- [ ] Theme selection cards on landing page have lift effect and border color change

### Navbar
- [ ] Navbar title link has opacity change on hover
- [ ] Mode badge has background change on hover
- [ ] Theme toggle button has scale and background change on hover
- [ ] "Back to List" links have appropriate hover state

### Form Elements
- [ ] Input fields have border color change on hover
- [ ] Textarea fields have border color change on hover
- [ ] Select dropdowns have border color change on hover
- [ ] Checkbox labels have color change on hover

## Glassmorphism Testing

### Light Theme
- [ ] Stat cards show frosted glass effect with semi-transparent white background
- [ ] Section cards show proper glassmorphism
- [ ] Table container shows glassmorphism
- [ ] Landing card shows glassmorphism
- [ ] Theme selection cards show glassmorphism
- [ ] Modal dialogs show glassmorphism

### Dark Theme
- [ ] All cards show proper dark glassmorphism with subtle white overlay
- [ ] Backdrop blur effect is visible on all cards
- [ ] Border colors are appropriate for dark theme

## Dark/Light Theme Testing

### Theme Toggle Button
- [ ] Button appears in navbar between user name and Switch Mode button
- [ ] Button shows ☀️ icon in light theme
- [ ] Button shows 🌙 icon in dark theme
- [ ] Clicking button toggles theme instantly
- [ ] Button has hover effect (scale + background)
- [ ] Button appears on all pages (index, create, edit, detail)

### Theme Persistence
- [ ] Selected theme is saved to localStorage
- [ ] Theme persists after page reload
- [ ] Theme persists after navigating between pages
- [ ] No flash of wrong theme on page load

### Color Consistency
- [ ] All text uses CSS variables (--text-primary, --text-secondary, --text-tertiary)
- [ ] All backgrounds use CSS variables
- [ ] All borders use CSS variables
- [ ] No hardcoded colors except intentional ones (red for required/delete)

### Component Appearance
#### Light Theme
- [ ] Background is white/off-white
- [ ] Text is dark and readable
- [ ] Cards are semi-transparent white with blur
- [ ] Borders are light gray
- [ ] Hover states are visible

#### Dark Theme
- [ ] Background is dark (#0a0a0a)
- [ ] Text is light and readable
- [ ] Cards are semi-transparent with white overlay and blur
- [ ] Borders are dark gray
- [ ] Hover states are visible

### All Pages
- [ ] Index/Dashboard page works in both themes
- [ ] Create page works in both themes
- [ ] Edit page works in both themes
- [ ] Detail page works in both themes
- [ ] Landing page works in both themes

## Landing Page Testing

### Three-Step Flow
- [ ] Name input is visible and functional
- [ ] Mode selection (Tester/Developer) is visible
- [ ] Theme selection (Light/Dark) is visible
- [ ] All three sections are on one page

### Theme Selection Cards
- [ ] Two cards displayed side by side
- [ ] Light theme card shows white preview
- [ ] Dark theme card shows dark preview
- [ ] Preview divs show bars and text elements
- [ ] Cards have glassmorphism effect

### Theme Card Interaction
- [ ] Clicking Light card selects it
- [ ] Clicking Dark card selects it
- [ ] Selected card has visible border/checkmark
- [ ] Unselected card is dimmed
- [ ] Only one card can be selected at a time

### Live Preview
- [ ] Clicking Light theme card applies light theme immediately to landing page
- [ ] Clicking Dark theme card applies dark theme immediately to landing page
- [ ] Theme change is smooth with transitions

### Submit Button
- [ ] Button is disabled when page loads
- [ ] Button stays disabled if name is empty
- [ ] Button stays disabled if mode is not selected
- [ ] Button stays disabled if theme is not selected
- [ ] Button becomes enabled when all three are filled
- [ ] Button text says "Enter App"

### Pre-selection Behavior
- [ ] If theme is saved in localStorage, it's pre-selected on page load
- [ ] If name and mode are saved, landing page is skipped entirely
- [ ] Landing page background reflects saved theme on load

### Form Submission
- [ ] Submitting form saves name, mode, and theme to session
- [ ] Theme is applied after submission
- [ ] User is redirected to main app (/static/index.html)

## Navigation Testing

### Theme Persistence Across Pages
- [ ] Theme stays consistent when navigating from index to create
- [ ] Theme stays consistent when navigating from index to detail
- [ ] Theme stays consistent when navigating from detail to edit
- [ ] Theme stays consistent when using back button
- [ ] Theme toggle works on every page

### Session and Theme Integration
- [ ] Mode switch doesn't affect theme
- [ ] Theme toggle doesn't affect mode
- [ ] Both preferences are saved independently

## Browser Testing
- [ ] Chrome/Edge: All features work
- [ ] Firefox: All features work
- [ ] Safari: Backdrop-filter works with -webkit- prefix
- [ ] Mobile browsers: Touch interactions work

## Performance
- [ ] Theme switch is instant (no lag)
- [ ] No flash of unstyled content on page load
- [ ] Hover animations are smooth (150ms transition)
- [ ] No layout shifts when switching themes

## Accessibility
- [ ] Theme toggle has descriptive title attribute
- [ ] All buttons are keyboard accessible
- [ ] Focus states are visible in both themes
- [ ] Color contrast is sufficient in both themes
- [ ] Required field indicators (red asterisks) are visible in both themes
