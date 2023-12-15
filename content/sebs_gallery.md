# Sebs.gallery

## Vision
A virtual art gallery experience in a browser to showcase works. It should be simple to navigate, have a minimalist aesthetic, and evoke a contemplative, serene feeling with a hint of excitement, as if one were discovering a new art space for the first time.
In the spirit of wabi-sabi its austere walls evoke, it should rely on minimal dependencies and have a simple software architecture.

## Process
I considered using a 3d graphics library and building a virtual environment, much like a video game, but I concluded that footage from a real location would be more vivid. This allowed me to keep things simple, using just images, video, and basic web technologies.

A good friend was running a gallery at the time, so I took the opportunity to film it between shows when the walls were bare. Then I did post processing in After Effects to add my name to the wall and sliced the clips to present them at the right time on the site as the user navigates through the space. Showing and hiding HTML5 video elements with `jQuery` did the job wonderfully. I deliberately included the ambient sound and shaky footage to create a more embodied experience. Then I overlaid the content over the walls, alluding to paintings and wall text. The content is dynamically loaded from markdown files and rendered with `marked`, which improved performance and made authoring more ergonomic. The only other library I used was `Mixpanel` for analytics.

<div class="image_carousel">
    <img src="img/gal_1.jpeg">
    <img src="img/gal_2.jpeg">
    <img src="img/gal_3.jpeg">
</div>

## Learning
- Working with pure HTML, CSS, and JS to create a UI was a meditative experience. Although frustrating at times, it deepened my understanding of specificity in CSS and made me appreciate its enormous potential.
- In some cases, content is completely under the fold, and the user might not be aware that there is a scrollable viewport to interact with. I added a bottom border to the viewport and a little arrow to address this UX concern.
- Initially each display wall had a background video, which was dizzying for most viewers. I made each wall a static image and only left the videos to transition between spaces.
- The site works well with a good network, but the video files are large and some optimization would improve accessibility.
- The biggest UX issue is that when I filmed the gallery, it felt more natural to start on the right wall and go left through the space. This goes against our left-to-right paradigm, which makes progressing through the content confusing. I addressed this by adding page indicator dots to the bottom of the page, which go left to right. The user might stumble initially, but it all quickly makes sense, and in a way this experience more closely resembles the way we would explore a physical space.
