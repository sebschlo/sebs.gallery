# Robockey

## Motivation

This project was part of the Mechatronics class at Penn, where about 30 teams of 3 or 4 people compete by creating autonomous hockey-playing wheeled robots. There is an IR constellation placed above the rink, which is observed by a Wii remote camera at the top of the robots so they can localize themselves, and an IR emitting puck is on the ground, which the robots can pursue using IR sensors on their periphery. The entire process of designing, building and testing 3 robots–2 players and a goalie–all occurred in a 4 week period.

## Role

Team of 3. Sole software engineer. Contributed to mechanical design.

## Process

First we investigated the robots of previous years to understand what worked well. Most teams used laser-cut stacks of acrylic for the structure of the robots, which had to fit within a cylindrical volume. We realized adding weight, sacrificing speed was a good tradeoff because you can push other robots out of the way. In terms of the software, the biggest challenges I faced were tuning the controls algorithms to narrow in on the puck without oscillating, and devising a coherent coordination strategy between the 3 robots (which could communicate amongst themselves) to play the game. This not only required a good technical implementation, but a solid game strategy as well. 

## Learning
The most important thing I took away from this experience was that testing early is essential. We witnessed some teams spend a long time perfecting their designs and attempting to test everything coming together in the end, which was a recipe for disaster. We were fortunate to test every sub component along the way. Even though we roughly divided the work by discipline (mechanical, electrical, software), we worked very closely together, which was essential as well. We also watched a lot of other matches to learn from other people’s experience and try to incorporate it into our designs. 

<div>
    <img src='img/rky_fleet.jpg' alt="">
    <p>
        Modeled, programmed and built 3 autonomous robots capable of playing hockey against other robots for Robockey tournament at UPenn. 3rd place out of ~30 teams, 4 week project duration, team of 3, personally wrote all code and contributed to mechanical design.
        <a href="http://medesign.seas.upenn.edu/index.php/Courses.MEAM510-12C-ROBOCKEY" rel="noopener noreferrer" target="_blank">Tournament rules</a>
    </p>
    <iframe src="https://player.vimeo.com/video/337200377" width="640" height="480" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
</div>