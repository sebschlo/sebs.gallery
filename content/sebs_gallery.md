# Sebs.gallery and CDP-Portfolio

![New Site](img/cdp-portfolio-site.gif)

[View live 3D version of Seb's Gallery](https://cdp-portfolio.vercel.app)

## Vision
A virtual art gallery experience in a browser to showcase works. It should be simple to navigate, have a minimalist aesthetic, and evoke a contemplative, serene feeling with a hint of excitement, as if one were discovering a new art space for the first time.
In the spirit of wabi-sabi that its austere walls evoke, it should rely on minimal dependencies and have a simple software architecture.

<div class="image_carousel">
    <img src="img/gal_1.jpeg">
    <img src="img/gal_2.jpeg">
    <img src="img/gal_3.jpeg">
</div>

## Process
I considered using a 3D graphics library and building a virtual environment, much like a video game, but I concluded that footage from a real location would be more vivid. This allowed me to keep things simple, using just images, video, and basic web technologies.

A good friend was running a gallery at the time, so I took the opportunity to film it between shows when the walls were bare. Then I did post-processing in After Effects to add my name to the wall and sliced the clips to present them at the right time on the site as the user navigates through the space. Showing and hiding HTML5 video elements with `jQuery` did the job wonderfully. I deliberately included the ambient sound and shaky footage to create a more embodied experience. Then I overlaid the content onto the walls, alluding to paintings and wall text. The content is dynamically loaded from Markdown files and rendered with `marked`, which improved performance and made authoring more ergonomic. The only other library I used was `Mixpanel` for analytics.

## Virtualization
During my time at CDP, I decided to rewrite the site using THREE.js to make it actually 3D. You can [check it out here](https://cdp-portfolio.vercel.app).

I used the images and video to reconstruct a 3D model of the place. Then I mapped scroll position with GSAP to the orientation of the camera. Clicking on paintings does a zoom-in animation into the frame. Displaying the projects reads Markdown files just like the original version.


## Learning
- Working with pure HTML, CSS, and JS to create a UI was a meditative experience. Although frustrating at times, it deepened my understanding of specificity in CSS and made me appreciate its enormous potential.
- Initially each display wall had a background video, which was dizzying for most viewers. I made each wall a static image and only left the videos to transition between spaces.
- The biggest UX issue is that when I filmed the gallery, it felt more natural to start on the right wall and go left through the space. This goes against our left-to-right paradigm, which makes progressing through the content confusing. I addressed this by creating a more traditional menu for navigation.
- While the CDP Portfolio version is fancier and more realistically 3D, I prefer the original version you see here. I find the video and simplicity to be more immersive than the full spatial recreation. However, the continuous scrolling (or side swiping on mobile) of the 3D site is a much better navigation experience.  
