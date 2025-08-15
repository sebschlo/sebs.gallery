# LeoTuvalu
*New York, NY, 2025*

![Banner|banner](img/leo-tuvalu/banner.jpeg)

## Provocation 

The Pacific island-nation of Tuvalu is expected to be one of the first countries in the world to lose its landmass to the climate collapse. The three coral islands and six atolls that make up the country, inhabited by 12,000 people, have a total land mass of less than 26 sq km. With an alarming rate of sea-level rise at 3.9 mm per year (twice the global average), the nation re-articulates itself beyond the threat of submergence. 

During the COP27 climate summit, Tuvalu's Minister, Simon Kofe, announced the nation-wide effort to record the entirety of Tuvalu via a digital twin in preparation for a worst-case scenario.

![recording|banner](img/leo-tuvalu/tuv2.JPG)

## Overview

LeoTuvalu is an iOS app that engages situated experience via ambisonic field recording and binaural spatial audio reproduction. It offers novel sensory interfaces to recall and re-imagine the rhythms of Tuvalu’s tides, winds, and human activities as a form of living archive. These sonic traces preserve not merely environmental moments, but serve as speculative instrument, mapping memory to space and envisioning modes of connection across physical and digital realms.

An ambisonic microphone was used to capture soundscapes spanning Tuvalu’s natural and social environments, from waves crashing on coral beaches to a cook scraping a coconut. The arbitrary, serendipitous nature of what was recorded illustrates the impossibility of creating any kind of authoritative, universal record of a place. Memories, by contrast, are a living process in a collective mind. Memories are subtly reshaped on each remembrance, eventually becoming myth. Precision is not the point. This project explores how spatial audio can act as an index into our own memories, countering the trend Arjun Appadurai describes: “The electronic archive, by allowing the formation of new prosthetic socialities, denaturalizes the relationship of memory and the archive, making the (interactive) archive the basis of collective memory, rather than leaving memory as the substrate which guarantees the ethical value of the archive. We are thus entering an era in which collective memory and the archive have mutually formative possibilities.”

Ambisonic field recording consists of using four microphones pointed outward to capture the differences in sound emanating from different directions surrounding the receiver. Sophisticated audio rendering algorithms allow the recreation of the experience with headphones capable of tracking the listener’s head orientation and updating how sound plays from a particular location as the listener moves. The recordings from the island were carefully arranged on a virtual plane that can be navigated through the app, continuously updating the spatial relationships between source and listener. With no visual aid, the experience elicits an immersive sound-based exploration, where physical, virtual, and mnemonic space are overlaid, allowing the recreation or re-imagination of the landscape through soundscape. 

![recording|banner](img/leo-tuvalu/tuv1.JPG)

## Process

This project took place in the GSAPP experimental clinic **Data Mourning**, led by Marina Otero Verzier and Daniel Miller. Quoting the syllabus, the clinic:

> analyzes the case of Tuvalu and its plans to become a fully virtual and digitized nation by transferring itself to the metaverse. As we witness the unraveling of worlds, the possibility of Tuvalu's digital twin opens questions on how to address the fragility of environments and communities, their care, custodianship, preservation and eventual loss in the face of the climate catastrophe.

The clinic also served as an experimental venue for all the disciplines at GSAPP (Architecture, Planning, Preservation, Computational Design, Real Estate Development) to engage a theme collaboratively. After conducting deep research and exploring the topic, we traveled as a class to Tuvalu in order to directly connect with the community and understand the situation. During the trip, I conducted extensive ambient recording and exploration. Throughout the semester, I developed the technology to make the experience work.

## App UI Highlights

- 3D scene view for placing and monitoring sound sources
- Plan view of sound sources and listener position
- Virtual joystick for navigation in the virtual plane
- Menu for selecting and moving sound sources
- Import/Export sound source layout for easy switching of experiences
- Presentation mode for the interactive experience, showing only the joystick


<div class="image_carousel">
<img src="img/leo-tuvalu/final_list.PNG" alt="Audio Selection List">
<img src="img/leo-tuvalu/final_menu.PNG" alt="Menu Options">
<img src="img/leo-tuvalu/final_bonk.PNG" alt="Location Details Screen">
</div>

## Technology Highlights

- The app plays the spatial audio I recorded through AirPods, simulating the relationship between source and listener
- When the virtual listener approaches a sound source, the audio renderer transitions from a point source located relative to the listener to immersive ambisonic reproduction, meaning the user experiences what they would have had they been moving their head in various directions, positioned where the microphone was
- Bluetooth Low Energy beacons can be placed in the room of the experience, and the distance between the listener and the beacon can be mapped to the intensity of sound effects, such as distortion and delay

### Early Prototypes

![LeoTuvalu Demo|banner](img/leo-tuvalu/output.gif)

The most important thing was to verify I was able to reproduce spatial audio using Apple's APIs. With relatively little documentation or examples available online, it was a challenge getting everything working properly.


### Final Results

<img src="img/leo-tuvalu/final_pres.PNG" alt="Presentation Mode" class="img-group">

For the interactive experience, presentation mode hides all the configuration options, allowing focused individual exploration of the complex soundscape compositions that result from the spatial arrangement of the recordings and navigation of the virtual space.

![final|banner](img/leo-tuvalu/final.JPEG)
*Final review*

![recording|banner](img/leo-tuvalu/eflux.jpeg)
*Presentation at **e-flux** in New York*

### Links

[Final Review Slide Deck](https://www.figma.com/deck/boHt6bGKyM6kh8qas8i44Y/Leo-Tuvalu-FINAL?node-id=1-568&viewport=-130%2C-62%2C0.61&t=T3DrGwBOJtTLj5zO-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)

[Download the App from TestFlight](https://testflight.apple.com/join/byDXFgeY)

### References

######  Simon Kofe,  “Rising sea levels force Tuvalu to move to the Metaverse: COP27 speech, ” accessed June 1, 2025, https://www.youtube.com/watch?v=lXpeO5BgAOM

######  Brouwer, Joke, Arjen Mulder, Susan Charlton, and V2_, eds. Information Is Alive: Art and Theory on Archiving and Retrieving Data] ; [Published on the Occasion of the Dutch Electronic Art Festival 2003 on Data Knitting (25 February - 10 March 2003), Organised by V2_. Rotterdam: V2/NAi Publishers, 2003.