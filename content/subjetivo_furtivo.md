# Subjetivo Furtivo
*Guatemala City, Guatemala, 2021*

<video autoplay loop muted playsinline preload="auto">
    <source src="img/subjetivo_furtivo.mp4" type="video/mp4">
</video>

## Vision
Solemne Centro, a club in Guatemala City providing safe space to a budding alternative and queer community amidst a hostile, traditional backdrop, reached out to create an interactive experience. Just as they recontextualized a space near the historic center to serve new speculative functions, we proposed decontextualizing words from syntax and presenting them as discrete entities, linked to the movements of bodies on a dancefloor rather than to each other in a sentence.

## Role

- Co-artist and software engineer.
- In collaboration with <a href="http://jamiedenburg.com/" target="_blank">Jamie Denburg Habie</a>: co-artist and curator of words.

## Process
I wrote a python program using OpenCV to track bodies moving in the frame. I then tuned an algorithm to measure several metrics of motion, which mapped to a vector space of curated words. Words are assigned to a person, displayed briefly alongside the edges of the corresponding body, and stamped on a graph logging the aggregate intensity of movement over time. The live graphic was projected during the event for everyone to see.

## Learning
The event we held to debut the system was a success. People eventually noticed that the intensity of their movements affected the candor of the selected adjectives, which created an energetic feedback loop. The DJ reported the graph being extremely useful to measure the energetic impact of their track selection. The unexpected juxtaposition of words resulted in delightful surprises. The only challenge we faced was the tradeoff between using more ambient light, which dimmed the projection but improved the camera’s vision, or vice versa. In the end we found a middle ground, but a more powerful projector or an IR camera would have made the system more effective.
