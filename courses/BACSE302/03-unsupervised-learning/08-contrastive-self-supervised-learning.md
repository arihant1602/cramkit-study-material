---
title: "Contrastive Self-Supervised Learning: SimCLR and BYOL"
summary: "Learning representations from unlabelled images with augmented views, the NT-Xent loss and BYOL's target network."
---

# Contrastive Self-Supervised Learning

Labels are expensive. **Self-supervised learning** makes a task from the data itself. In **contrastive** learning the task is: two altered copies of one image should have similar representations, and copies of different images should not.

## 1. Vocabulary

- **View:** an augmented copy (crop, flip, colour jitter, blur).
- **Positive pair:** two views of the same image.
- **Negative pair:** views of different images.
- **Encoder** $f$ (for example a ResNet) gives $h = f(x)$; **projection head** $g$ (small MLP) gives $z = g(h)$.

## 2. SimCLR

1. Take $N$ images and make two views each: $2N$ views.
2. Compute $z$ for all.
3. For each view, its partner is the positive and the other $2N-2$ are negatives.
4. Minimise the **NT-Xent** loss:

$$\ell_{i,j} = -\log\frac{\exp(\text{sim}(z_i,z_j)/\tau)}{\sum_{k\ne i}\exp(\text{sim}(z_i,z_k)/\tau)}, \qquad \text{sim}(a,b) = \frac{a^Tb}{\lVert a\rVert\lVert b\rVert}$$

5. Average over all $2N$ views. After training, discard $g$ and use $h$.

```mermaid
flowchart TB
  X["Image"] --> V1["View 1"]
  X --> V2["View 2"]
  V1 --> F1["Encoder f"]
  V2 --> F2["Encoder f, same weights"]
  F1 --> G1["Head g"]
  F2 --> G2["Head g"]
  G1 --> L["Contrastive loss"]
  G2 --> L
```

SimCLR needs large batches to supply many negatives, strong augmentation and a nonlinear head. A small **temperature** $\tau$ puts more weight on hard negatives.

## 3. Worked example

Unit vectors: $z_1=(1,0)$, $z_2=(0.8,0.6)$ (a pair) and $z_3=(0,1)$, $z_4=(-0.6,0.8)$ (a pair). $\tau = 0.5$.

For $z_1$: similarities to $z_2,z_3,z_4$ are $0.8, 0, -0.6$. Exponentials of sim$/\tau$: $4.953, 1, 0.301$, sum $6.254$. Loss $-\ln(4.953/6.254) = 0.233$.

For $z_2$: similarities to $z_1, z_3, z_4$ are $0.8, 0.6, 0$, giving $4.953, 3.320, 1$. Loss $0.627$. It is higher because $z_3$ is a close negative.

By symmetry $z_3$ gives $0.627$ and $z_4$ gives $0.233$. Mean $= 0.430$.

```python
import numpy as np

z = np.array([[1, 0], [0.8, 0.6], [0, 1], [-0.6, 0.8]])
S = z @ z.T / 0.5
np.fill_diagonal(S, -np.inf)
partner = [1, 0, 3, 2]
loss = [-np.log(np.exp(S[i, j]) / np.exp(S[i]).sum()) for i, j in enumerate(partner)]
print(np.round(loss, 3).tolist(), round(float(np.mean(loss)), 3))
```

Output:

```text
[0.233, 0.627, 0.627, 0.233] 0.43
```

## 4. BYOL

**Bootstrap Your Own Latent** uses **no negatives**. It has two networks:

- **Online:** encoder, projector and an extra **predictor** $q$; trained by gradients.
- **Target:** encoder and projector only; its weights are a moving average of the online ones.

$$L = \lVert \bar q(z_{online}) - \bar z'_{target}\rVert^2 = 2 - 2\cos(q(z), z')$$

(bars mean unit length). No gradient flows into the target. Update:

$$\xi \leftarrow \tau\xi + (1-\tau)\theta$$

with $\tau$ near 1, such as 0.99 or higher. The loss is applied both ways by swapping the views.

A constant output would give zero loss (**collapse**). The predictor, the stop-gradient and the slow target together prevent it in practice.

**Worked:** prediction $(0.6,0.8)$, target $(1,0)$: loss $= 2 - 2(0.6) = 0.8$. With $\tau = 0.99$, a target weight 0.500 and online weight 0.700 give $0.99(0.5) + 0.01(0.7) = 0.502$.

## 5. Comparison

| | SimCLR | BYOL |
|---|---|---|
| Negatives | yes | no |
| Networks | one, shared | online and target |
| Batch size sensitivity | high | lower |
| Avoids collapse by | negatives | predictor, stop-gradient, moving average |

**Evaluation:** freeze the encoder and train a linear classifier (**linear probe**), or fine-tune with a few labels.

## Common mistakes

- Including $k = i$ in the denominator.
- Using the projection output $z$ downstream instead of $h$.
- Saying BYOL updates the target by backpropagation.

## Exam notes

**Memorise:** NT-Xent, the BYOL moving average, collapse.

**Likely questions**

1. **Role of augmentation?** It defines what the representation should ignore.
2. **What is representation collapse?** All inputs mapped to the same vector.
3. **Why temperature?** It sets how sharply similar negatives are penalised.
4. **Why is it self-supervised?** The pairing labels come from the data itself.
