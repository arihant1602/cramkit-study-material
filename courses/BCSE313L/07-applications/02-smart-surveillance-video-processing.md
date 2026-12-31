---
title: "Smart Surveillance: Real-Time Human Object Tracking at the Edge"
summary: "Edge video pipeline, human detection with Haar cascades, HOG with SVM and lightweight CNN, tracking and latency budget."
---

# Smart Surveillance: Real-Time Human Object Tracking at the Edge

## The idea in plain language

Sending every camera's video to the cloud is too slow and too big. An **edge device next to the camera** finds people in each frame, follows them, and sends only useful results onward.

## Three-level design

```mermaid
flowchart LR
    CAM["Camera"] --> E["Edge: detect and track humans"]
    E --> F["Fog: analyse behaviour, combine cameras, raise alarms"]
    F --> C["Cloud: archive and offline analysis"]
```

| Level | Task | Speed need |
|---|---|---|
| Edge | Detection, feature extraction, tracking | Real time |
| Fog | Behaviour recognition, correlation across cameras | Near real time |
| Cloud | Long-term storage, search, model training | Delay tolerant |

## Human detection methods

| Method | How it works | Strength | Weakness |
|---|---|---|---|
| **Haar cascade** | Simple light and dark rectangle features in a chain of classifiers that reject background early | Very fast, little memory | More false detections; sensitive to pose and light |
| **HOG with linear SVM** | Histograms of edge directions, then a classifier | Better for upright people | Heavier; struggles with occlusion |
| **CNN detectors** | Learned features | Most accurate | Large models are too heavy |
| **Lightweight CNN** | Uses **depthwise separable convolution** to cut computation | Good accuracy on small boards | Still needs tuning and training data |

### Why depthwise separable convolution is cheaper

For kernel size $k$, input channels $M$, output channels $N$, the cost relative to ordinary convolution is

$$\frac{1}{N} + \frac{1}{k^2}$$

For $k = 3$, $N = 64$: $\frac{1}{64} + \frac{1}{9} = 0.127$, about 8 times fewer multiplications.

## Tracking

Detection is costly, so detect occasionally and **track** in between. A tracker such as a correlation filter (for example KCF) or a Kalman filter predicts and updates each person's box. Detection and tracked boxes are matched by overlap:

$$IoU = \frac{\text{area of intersection}}{\text{area of union}}$$

A new detection with no match starts a new track; a track unseen for several frames is deleted.

**IoU example.** Two boxes of area 100 each overlap by 60: $IoU = 60 / (100 + 100 - 60) = 0.43$.

## Worked example: frame budget

Detection takes 250 ms and tracking 30 ms per frame on a single-board computer (assumed). Detect on 1 frame in 10:

$$T_{avg} = \frac{250 + 9 \times 30}{10} = 52 \text{ ms} \Rightarrow 19.2 \text{ frames per second}$$

Detecting every frame gives only 4 frames per second. The trade-off: new people may be noticed up to 10 frames late.

## Challenges and benefits

Benefits: low latency, bandwidth saving, privacy. Challenges: limited CPU and memory, lighting and occlusion, identity switches, physical security of devices, updating models on many cameras.

## From tracks to meaning

Tracking gives each person a path over time. The fog layer can then apply rules such as: entry into a restricted zone, loitering (the same identity in one area longer than a limit), sudden running, or a person falling. Each needs the track, not single detections.

## Bandwidth example

A camera stream of 4 Mbps produces $4 \times 3600 / 8 = 1800$ MB per hour. If the edge instead sends, for each of up to 10 tracked people, a 50-byte record 5 times a second, that is $10 \times 50 \times 5 = 2500$ bytes per second, or 9 MB per hour, 200 times less. Short clips are uploaded only when a rule fires.

## Where to run each step

| Step | Cost | Place |
|---|---|---|
| Frame capture and resize | Low | Camera |
| Human detection | High | Edge board |
| Tracking | Low | Edge board |
| Behaviour rules across cameras | Medium | Fog |
| Search over weeks of footage | Very high | Cloud |

When one board serves several cameras, divide the frame budget among them: at 52 ms average per frame, one board handles about 19 frames a second in total, roughly 4 frames a second for each of 5 cameras. Add boards or lower the frame rate if the application needs more.

## Common mistakes

- Running a large CNN on every frame and claiming real time.
- Confusing detection with tracking.
- Sending full video to the cloud after edge processing.

## Exam notes

**Memorise**

- [ ] Edge, fog, cloud tasks
- [ ] Haar, HOG with SVM, lightweight CNN
- [ ] Detect then track; IoU

**Likely questions**

1. **Design an IoT surveillance architecture with edge computing.**
   Three levels with detection at edge; list challenges and benefits.
2. **Why lightweight CNN?**
   Accuracy close to heavy models at much lower cost.
3. **Why track between detections?**
   Tracking is far cheaper and keeps identity.
