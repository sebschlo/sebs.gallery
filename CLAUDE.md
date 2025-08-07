# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Sebastian Schloesser's virtual art gallery website - a minimalist, immersive web experience built with vanilla HTML, CSS, and JavaScript. The site simulates walking through a physical gallery space using video transitions and overlaid content to showcase artistic works and projects.

## Architecture

### Core Structure
- **index.html** - Single-page application entry point with embedded video elements, navigation buttons, and wall content
- **js/main.js** - Main application logic handling video transitions, navigation, content loading, and mobile optimization
- **css/main.css** - Styling based on HTML5 Boilerplate with custom gallery-specific styles
- **content/*.md** - Markdown files containing project descriptions and artwork details
- **img/** - Images for artworks and gallery interface
- **video/** - Video files for gallery transitions and ambient audio

### Key Components

**Video-Based Navigation System:**
- Uses HTML5 video elements to simulate walking through gallery spaces
- Wall images (`wall_1.png` to `wall_5.png`) serve as static backgrounds between transitions
- Forward/backward transition videos (`trans1_f.mp4`, `trans1_r.mp4`, etc.) create movement illusion
- Global navigation state tracked via `global_index` variable

**Dynamic Content Loading:**
- Project details loaded dynamically from markdown files in `content/` directory
- Uses `marked.js` library to parse markdown into HTML
- Content overlaid on wall backgrounds to simulate gallery wall text and artwork

**Mobile Optimization:**
- Automatic mobile detection and responsive layout adjustments
- Video autoplay handling for mobile browsers with strict autoplay policies
- Touch-friendly navigation button repositioning

**Analytics Integration:**
- Mixpanel tracking throughout user journey and interactions

## Development Commands

This project uses no build system or package management - it's pure vanilla web technologies. Development is done by:

1. **Local Development:** Serve files with any HTTP server (e.g., `python -m http.server 8000`)
2. **Content Editing:** Edit markdown files in `content/` directory
3. **Styling:** Modify `css/main.css` for visual changes
4. **Functionality:** Update `js/main.js` for behavioral changes

## Content Management

- **Adding New Projects:** Create new `.md` files in `content/` directory and reference them in the appropriate wall section in `index.html`
- **Updating Project Info:** Edit existing markdown files in `content/` directory
- **Adding Images:** Place in `img/` directory and reference in markdown files or HTML

## Key Dependencies

- **jQuery** (CDN) - DOM manipulation and AJAX
- **marked.js** (CDN) - Markdown parsing
- **Font Awesome** (CDN) - Icons
- **Mixpanel** (CDN) - Analytics
- **HTML5 Boilerplate** - Base CSS framework

## Testing

No formal testing framework. Manual testing recommended across:
- Desktop browsers (Chrome, Firefox, Safari)
- Mobile devices (iOS Safari, Android Chrome)
- Video autoplay functionality
- Content loading and markdown rendering