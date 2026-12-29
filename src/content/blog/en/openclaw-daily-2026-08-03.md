---
title: "August 3 AI brief: where does the camera image go in a Jetson browser demo?"
description: "Compare two Jetson projects without transferring claims between them. Map capture, inference, display and storage before describing a camera demonstration as local."
pubDate: 2026-08-03
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A laptop displays a browser window. A camera sees a numbered card. A Jetson board produces the answer. Did the original image leave the device that captured it? The answer on screen cannot tell you.

## Separate the projects in the roundup

[NVIDIA’s July 28 Jetson roundup](https://blogs.nvidia.com/blog/build-ai-with-nvidia-jetson/) includes a Reachy Mini Lite voice and vision assistant on Jetson Orin Nano Super. Its description explicitly discusses operation without internet access at runtime. A different example presents live vision language model inference on Jetson AGX Orin through a browser interface.

A runtime claim about the first project does not automatically describe the second. A browser may display an answer or capture an image. Knowing where inference runs does not tell you which device supplied the input, how it traveled or whether a copy remains after the demonstration.

## Draw the path for one numbered card

Consider two hypothetical classroom arrangements. Neither is a claim about the actual wiring of the published projects.

| Stage | Arrangement A | Arrangement B |
|---|---|---|
| Capture | Camera attached to the board | Laptop camera |
| Inference | Board | Board |
| Display | Answer on laptop | Answer on laptop |
| Transfer to explain | How the answer reaches the browser | How input reaches the board and the answer returns |

Both operators can truthfully say that inference runs on the board. If the classroom requires raw images to stay on the capture device, the second arrangement cannot meet that condition by sending images to a separate board. In the first arrangement, check whether a preview stream or a recording option also exports images. The cable layout alone is insufficient evidence.

Ask the demonstrator to identify the capture device, inference device, display and storage location. Leave a field unknown when there is no record for it. If the demonstration must also meet a timing target, record capture and display times separately using the [frame-age exercise](/en/blog/openclaw-daily-2026-07-29/).
