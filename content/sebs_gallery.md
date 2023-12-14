# Sebs.gallery

## Vision
A virtual art gallery experience in a browser to showcase works. It should be simple to navigate, have a minimalist aesthetic, and evoke a contemplative, serene feeling with a hint of excitement, as if one were discovering an exciting new art space for the first time.
In the spirit of wabi-sabi its austere walls evoke, it should also rely on minimal software dependencies and remain as simple as possible in its architecture.

## Process
I considered using a 3d graphics library and building a virtual environment, much like a video game, but I concluded footage from a real location would be more effective. This allowed me to keep the tech simple, using just images, video, and basic web technologies.

My friend was running a gallery at the time, so I took the opportunity to film it between shows, when the walls were bare. Then I did some post processing in After Effects to add my name to the wall, and sliced the clips to present them at the right time on the site, as the user navigates through the space. Showing and hiding HTML5 video elements with `jQuery` did the job wonderfully. I deliberately included the ambient sound and shaky footage to create a more realistic experience. Then I overlay the content in scroll views over the walls, alluding to the metaphor of paintings and wall text. The content is loaded up from markdown files and parsed with `marked`, which made authoring more ergonomic. The only other library used is `Mixpanel` for analytics. 

<div class="image_carousel">
    <img src="img/gal_1.jpeg">
    <img src="img/gal_2.jpeg">
    <img src="img/gal_3.jpeg">
</div>

## Learning
Working with pure HTML and CSS to create a UI was a meditative experience, especially coming from the iOS world, where powerful UI libraries are at your disposal. Although frustrating at times, it deepened my understanding of specificity in CSS, and made me appreciate its enormous potential.

In some cases, content is completely under the fold, and the user might not be aware that there is a scrollable viewport to interact with. I added a bottom border to the viewport and a little arrow to address this UX concern.

Initially each display wall had background video,  which was dizzying for some viewers, so I made each wall a static image and only left the videos to transitions between spaces.

The concept works well with a good network, but due to the size of the videos, some work to optimize the site could improve accessibility.
