# Sebs.gallery

## Vision
A virtual art gallery experience in a browser to showcase works. It should be simple to navigate, have a minimalist aesthetic, and evoke a contemplative, serene feeling with a hint of excitement, as if one were discovering an exciting new art space for the first time.
In the spirit of wabi sabi its austere walls evoke, it should also rely on minimal software dependencies and remain as simple as possible in its architecture.

## Process
Rather than using popular frameworks, such as React and Bootstrap, I simply started with the HTML5 boilerplate project, added some fonts and icons as styles, and only imported essential JS libraries: `JQuery` for basic utility, `marked` for Markdown parsing, and `Mixpanel` for analytics. Other than that I started off . I shot videos at a friend’s gallery between shows while the walls were empty to capture the space. Then I placed the sliced clips as full screen HTML5 video elements and created a simple script to switch between them. The content is written as markdown files, which get rendered over the video background, appearing as frames and wall text. I deliberately include the ambient sound and leave shaky footage to create a more realistic experience.

## Learning
Initially each display wall had a video with small movements, which was dizzying for some viewers, so I made each wall a static image and only left the videos to transitions between spaces.
The concept works well with a good network, but due to the size of the videos, some work to optimize the site could improve accessibility.
At the time I created the site, it was not feasible to include auto-played videos in iOS browsers in the background, which compromised the functionality of the site on mobile.
