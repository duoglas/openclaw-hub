---
title: "July 29 AI brief: why 67 TOPS cannot tell you how old a Jetson camera result is"
description: "Distinguish display cadence from the age of a camera result. A four-frame example shows how ten updates per second can coexist with half a second of delay."
pubDate: 2026-07-29
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A display refreshes every tenth of a second. Someone holds up a new card and waits half a second for the answer to change. Neither observation contradicts the other.

In its [July 28 collection of Jetson projects](https://blogs.nvidia.com/blog/build-ai-with-nvidia-jetson/), NVIDIA lists 67 trillion operations per second for Jetson Orin Nano Super and describes computer vision applications. That hardware figure does not measure time spent in a queue, let alone the time from capturing a particular image to displaying an answer about it.

## Match each answer to a frame

Here is an invented trace in milliseconds from one clock. The letters identify the original images. This is not a benchmark of the board or of a particular model.

| Frame | Capture | First visible result | Frame age at display |
|---|---:|---:|---:|
| A | 0 | 500 | 500 |
| B | 100 | 600 | 500 |
| C | 200 | 700 | 500 |
| D | 300 | 800 | 500 |

The initial wait is 500 milliseconds. There are three intervals between four outputs, so the average interval is `(800 − 500) / 3 = 100` milliseconds. That corresponds to ten updates per second during this sample. Subtract capture time from display time within each row and every result is half a second old. Discarding the first row as warm-up does not remove that lag.

## Pick a measure that matches the job

For a recorded video archive, a reviewer may care most about total processing time and missing frames. For a live question about the card currently in view, a reviewer needs a maximum acceptable age for the displayed result. A system that drops older frames may improve freshness at the cost of coverage. Record both the age and the number of skipped frames.

For a demonstration, use numbered cards and record when each enters the camera feed and when its corresponding answer first appears. A camera’s nominal frame rate cannot replace either timestamp. If connectivity is also a constraint, test it separately using the [offline restart checklist](/en/blog/openclaw-daily-2026-07-30/).
