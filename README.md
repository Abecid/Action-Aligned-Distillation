# Call-SDPO Proposal Project

A standalone research-proposal site for **Call-SDPO: Typed, Action-Aligned Self-Distillation for Multimodal Function-Calling Agents**.

## Files

- `index.html` — complete proposal report
- `styles.css` — responsive project-page styling
- `app.js` — method tabs, examples, typed-credit visualization, experiment tabs, and cost intuition
- `assets/current-vs-call-sdpo.svg` — current retry baseline vs proposed method
- `assets/typed-credit-routing.svg` — feedback-channel to token-span routing
- `assets/experiment-plan.svg` — staged experimental plan
- `METHOD.md` — compact technical specification

## Preview locally on macOS

```bash
cd call_sdpo_proposal
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000
```

The page can also be opened directly by double-clicking `index.html`.

## Publish free with GitHub Pages

1. Create a public GitHub repository.
2. Copy this folder's contents into the repository root.
3. Push to `main`.
4. In GitHub, open **Settings → Pages**.
5. Select **Deploy from a branch**, `main`, and `/ (root)`.

## Status

The page clearly distinguishes:

- implemented prototype components in `adam/action-aligned-sdpo`;
- proposed paper-level typed token-span routing;
- expected targets versus actual results.
