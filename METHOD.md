# Call-SDPO Technical Specification

## Problem

A multimodal function-calling agent generates a long trajectory

\[
\tau=(x_1,a_1,o_2,\ldots,x_T,a_T,o_{T+1}),
\]

where each assistant action contains reasoning plus a typed function call. Final scalar reward and terminal visual critique are poorly aligned with the individual call, argument, or decision that caused the result.

The current Contour retry baseline generates and judges a second feedback-conditioned environment trajectory, then distills its actions. This provides state-consistent correction but doubles environment and judge work and trains on retry states rather than the original on-policy states.

## Method

For original action \(a_t\sim\pi_\theta(\cdot\mid x_t)\), build an action-local feedback packet

\[
f_t=\operatorname{Pack}(f_t^{schema},f_t^{execution},f_t^{state},f_t^{visual},f_t^{efficiency}).
\]

Select a sparse action set before teacher scoring:

\[
\mathcal S(\tau)=\operatorname{TopM}\{c_t\}_{t=1}^T.
\]

For each selected action, student and teacher score the exact same original response prefix:

\[
p_{t,k}(z)=\pi_\theta(z\mid x_t,a_{t,<k}),
\]

\[
q_{t,k}(z)=\pi_{\bar\theta}(z\mid x_t,f_t,a_{t,<k}).
\]

The paper-level version routes typed feedback to token spans:

\[
w_{t,k}=\sum_c r_{t,c}M_{t,k}^{(c)}.
\]

Recommended joint objective:

\[
\mathcal L=\mathcal L_{GRPO}+\lambda\sum_{t\in\mathcal S(\tau)}\sum_k w_{t,k}
D_{\alpha\text{-JS}}\!\left(p_{t,k}\,\|\,\operatorname{sg}(q_{t,k})\right).
\]

## Implemented prototype

The branch `adam/action-aligned-sdpo` implements:

- exact original prompt/action token capture;
- immediate tool outcome and verifier feedback;
- one screenshot-aware judge with sparse critical-action diagnoses;
- top-M action selection;
- same-action student/teacher pair creation;
- reuse of the existing top-k generalized-JSD Megatron loss;
- Baseten launch wiring.

The prototype currently applies the loss to the whole selected assistant action. Typed reasoning/tool-name/argument span weights are the next paper-level implementation.

## Required evaluation

Compare:

1. GRPO only;
2. current feedback-conditioned retry distillation;
3. dense same-action SDPO with global feedback;
4. tool-result-only Call-SDPO;
5. Call-SDPO with visual action diagnoses;
6. Call-SDPO + GRPO.

Measure deployed quality, tool behavior, action-credit alignment, environment/judge cost, teacher tokens, GPU-hours, and transfer to a multimodal function-calling computer-use benchmark.
