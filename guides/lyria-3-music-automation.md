# Automate Google Lyria 3 Pay-Per-Song Music in Activepieces & Webhooks

Generate royalty-free background music tracks inside automated pipelines with **Google Lyria 3 Clip ($0.06/30s)** and **Google Lyria 3 Pro ($0.12/full song)** using one pay-as-you-go balance ($5 minimum top-up, valid for 12 months, no Suno/Udio monthly subscription).

## HTTP Request Step

- **Method:** `POST`
- **URL:** `https://genmagic.co/api/v1/audio/music`
- **Header:** `Authorization: Bearer {{GENMAGIC_API_KEY}}`
- **Body:**
```json
{
  "model": "google/lyria-3-pro-preview",
  "prompt": "Warm upbeat acoustic background track for a SaaS product demo, 112 BPM"
}
```

- Google Lyria 3 Studio: https://genmagic.co/pay-as-you-go/lyria
- Pay-As-You-Go AI Music Hub: https://genmagic.co/pay-as-you-go-ai-music-generator
