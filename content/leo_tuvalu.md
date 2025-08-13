# LeoTuvalu
*New York, NY, 2025*

[Slide Deck](https://www.figma.com/deck/boHt6bGKyM6kh8qas8i44Y/Leo-Tuvalu-FINAL?node-id=1-568&viewport=-130%2C-62%2C0.61&t=T3DrGwBOJtTLj5zO-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)

[Download App Beta](https://testflight.apple.com/join/byDXFgeY)

![Banner|banner](img/leo-tuvalu/banner.jpeg)

## Provocation 

#### “the electronic archive, by allowing the formation of new prosthetic socialities, denaturalizes the relationship of memory and the archive, making the (interactive) archive the basis of collective memory, rather than leaving memory as the substrate which guarantees the ethical value of the archive. We are thus entering an era in which collective memory and the archive have mutually formative possibilities”

##### - Archive and Aspiration by Arjun Appadurai


## Overview

LeoTuvalu is an environmental data visualization project that turns complex climate and sea‑level information for Tuvalu into an intuitive, mobile experience. It helps residents, planners, and advocates explore risk, adaptation, and timelines through clear, place‑based visuals.

The home screen features a minimalist design with a central map view and intuitive virtual position controls, making environmental data exploration accessible to users of all technical backgrounds.

![Final Home Screen](img/leo-tuvalu/final_home.PNG)

## Highlights

- Interactive map and timeline to explore sea‑level and inundation scenarios
- Layered context: elevation, population centers, infrastructure, and cultural sites
- Narrative walkthroughs to support policy and community conversations
- Lightweight, offline‑friendly design for low‑connectivity environments

Users can explore different locations across Tuvalu by moving through virtual field recordings. The map interface provides spatial context while maintaining clean visual hierarchy.

![Interactive Map View](img/leo-tuvalu/final_field.PNG)

Each location offers detailed environmental information with place‑based audio experiences. The "Boat bonk" location at Coconut Farm demonstrates how the app contextualizes climate data within familiar local landmarks.

![Location Details Screen](img/leo-tuvalu/final_bonk.PNG)

## Process

- Researched stakeholder needs and distilled adaptation questions into navigable views
- Prototyped flows and visual encodings in Figma; iterated through quick user testing
- Built a native iOS beta focused on performance, clarity, and approachable framing

### Early Prototypes

![LeoTuvalu Demo](img/leo-tuvalu/output.gif)

The design evolved from initial wireframe concepts to a polished interface. Early prototypes explored different approaches to spatial navigation and data visualization before settling on the current clean, map‑centered design.

![Early Home Prototype](img/leo-tuvalu/early_proto_home.jpeg)

Audio management was a key challenge, requiring intuitive controls for selecting and managing multiple environmental soundscapes. The prototype shows the evolution from simple list‑based selection to the more sophisticated audio source management in the final version.

![Early Audio List Prototype](img/leo-tuvalu/early_proto_list.jpeg)

## Technology

- iOS (Swift) with native rendering for smooth interaction
- Aggregation and preprocessing of open climate and geospatial datasets
- Local caching for reliable field use

### Final Application Screenshots

The finished app features a comprehensive audio selection system with location‑based environmental recordings. Users can choose from various soundscapes including coconut farm ambiences, crab populations, and coastal environments, each tied to specific geographic coordinates.

<div class="img-group-container">
<img src="img/leo-tuvalu/final_list.PNG" alt="Audio Selection List" class="img-group">
<img src="img/leo-tuvalu/final_menu.PNG" alt="Menu Options" class="img-group">
<img src="img/leo-tuvalu/final_menu2.PNG" alt="Settings & Configuration" class="img-group">
</div>

The interface provides access to presentation mode and configuration options, designed for both individual exploration and guided community discussions about climate adaptation strategies. Advanced settings allow users to manage multiple audio sources simultaneously, supporting complex soundscape compositions that reflect the layered environmental realities of different island locations.

## Status

- Public beta available via TestFlight
- Ongoing data and UX refinements; preparing content updates aligned with current adaptation work

The presentation mode transforms the app into a tool for community engagement and policy discussions, featuring head tracking and spatial audio calibration for immersive group experiences that help stakeholders viscerally understand climate projections.

![Presentation Mode](img/leo-tuvalu/final_pres.PNG)
