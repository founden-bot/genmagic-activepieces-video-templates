# GenMagic Activepieces Video Templates

3 importable **Activepieces** `.json` video automation flow templates built for [`@genmagic/piece-genmagic`](https://www.npmjs.com/package/@genmagic/piece-genmagic).

## Included Templates

1. `templates/01-google-sheets-batch-veo31-video.json` - New Google Sheets row -> `google/veo-3.1-lite` video with native audio.
2. `templates/02-webhook-product-video-seedance.json` - Webhook trigger -> `bytedance/seedance-2.0-fast` 9:16 product clip.
3. `templates/03-rss-daily-shorts-grok-video.json` - New RSS item -> `x-ai/grok-imagine-video-1.5-lite` vertical short.

## Setup

1. Install `@genmagic/piece-genmagic` in your Activepieces instance (or use the built-in HTTP piece against `https://genmagic.co/api/v1/videos`).
2. Get a GenMagic API key at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=repo&utm_campaign=activepieces-video-templates).
3. Import any `.json` file from `templates/` in Activepieces Flows -> **Import Flow**.

## Live Served Video Models

| Model ID | Best For | Resolutions | Durations | Native Audio | Starting Price |
|---|---|---|---|---|---|
| `google/veo-3.1-lite` | Fast high-volume clips, first+last frame | 720p, 1080p | 4s, 6s, 8s | Yes | $0.045/sec (720p) |
| `google/veo-3.1-fast` | Crisp 1080p/4K commercial shots | 720p, 1080p, 4K | 4s, 6s, 8s | Yes | $0.12/sec (720p) |
| `x-ai/grok-imagine-video-1.5-lite` | Ultra-low-cost batch shorts & drafts | 480p, 720p, 1080p | 1s-15s | Yes | $0.03/sec (480p) |
| `alibaba/happywan` | Consistent characters & up to 45s clips | 480p, 720p, 1080p | 2s-45s | Yes | $0.075/sec (480p) |
| `bytedance/seedance-2.0-fast` | Dynamic motion & product ads | 480p, 720p | 4s-15s | Yes | $0.081/sec (480p) |
| `bytedance/seedance-2.5-flash` | Multi-reference consistent characters | 480p, 720p | 4s-30s | Yes | $0.101/sec (480p) |
| `black-forest-labs/flux-3-1-video` | High-detail 1080p-4K product visuals | 720p, 1080p, 2K, 4K | 5s-20s | Yes | $0.09/sec (720p) |
| `runway/gen-4.5` | Cinematic camera control | 720p | 2s-10s | No | $0.18/sec (720p) |
| `minimax/hailuo-2.3` | Stylized character motion | 1080p | 6s, 10s | No | $0.123/sec (1080p) |


## Agencies & Creators

- Bulk credit packs ($100-$1,000): [genmagic.co/pricing](https://genmagic.co/pricing?utm_source=github&utm_medium=repo&utm_campaign=activepieces-video-templates)
- Affiliate program (15% cash first 30 days + 10% credit months 2-12): [genmagic.co/affiliates](https://genmagic.co/affiliates?utm_source=github&utm_medium=repo&utm_campaign=activepieces-video-templates)
## Official SDKs, CLI & MCP (`genmagic@0.2.0`)

Prefer code, CLI, or an AI coding agent alongside visual workflows? Every tool shares the exact same `GENMAGIC_API_KEY` and pay-as-you-go balance (or Annual Pro `$180/yr` -> `$216` credit / Studio `$490/yr` -> `$588` credit):

```bash
# Python SDK, CLI & built-in MCP server
pip install genmagic
uvx --from genmagic genmagic-mcp

# JavaScript / TypeScript SDK & CLI
npm install genmagic

# LangChain / LangGraph & Flowise packages
pip install langchain-genmagic
npm install langchain-genmagic flowise-genmagic
```

Get your instant `$0.50` starter API key at [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github&utm_medium=repo&utm_campaign=sdk-020).

## Live Pay-As-You-Go Pricing (Dec 2026, No Subscription)

One GenMagic balance, with top-up credit valid for 12 months ($0.50 free verified starter credit, top-ups from $5, $0 billed on failed renders) powers every workflow:

- **Video:** [from $0.037/clip](https://genmagic.co/pay-as-you-go-ai-video-generator) (Veo 3.1, Seedance 2.0 & 2.5, Wan 3.0, HappyWan, Grok Imagine, Runway Gen-4.5; [per-second table](https://genmagic.co/video-api-pricing))
- **Images:** [from $0.01/image](https://genmagic.co/pay-as-you-go-ai-image-generator) (Nano Banana 3, GPT Image 2.6 Sunburst, FLUX 3, Seedream 5)
- **Vector SVG & Cutouts:** [Recraft Vector SVG API](https://genmagic.co/svg-api) (from $0.075/SVG, $0.12 for V4.1 Vector) and [Background Removal API](https://genmagic.co/background-removal-api) ($0.015/image)
- **Music:** [Google Lyria 4 ($0.15/song) & Lyria 3 ($0.12/song, $0.06/30s clip)](https://genmagic.co/pay-as-you-go/lyria)
- **Platform Guide & Direct Top-Up:** [Developers & API hub](https://genmagic.co/developers) and [all integrations](https://genmagic.co/integrations)
- **Unified OpenAI-compatible API:** [Pay-as-you-go AI API](https://genmagic.co/pay-as-you-go-ai-api) (`GET https://genmagic.co/api/v1/models`)


## Monthly API Plans & Agency Volume Packs
- **Monthly API Plans (+12% free credit + 12% Auto Top-Up bonus)**: Pro ($18/mo -> $20 credit), Studio ($49/mo -> $55 credit), and Team & Agency ($149/mo -> $167 credit) with 60-day rollover, up to 25 free team seats, and VAT/tax-ID invoices at [genmagic.co/pricing#plans](https://genmagic.co/pricing#plans?utm_source=github&utm_medium=repo&utm_campaign=genmagic-activepieces-video-templates).
- **Agency Volume Credit Packs**: $50, $100, $250, $500, and $1,000 packs, valid for 12 months, on one VAT/tax-ID invoice at [genmagic.co/agencies](https://genmagic.co/agencies?utm_source=github&utm_medium=repo&utm_campaign=genmagic-activepieces-video-templates).

## Plans & Agency/Team Billing

Every model runs on one balance (pay-as-you-go top-ups from $5, valid for 12 months, or Monthly & Annual API/Studio plans):

| Plan | Monthly | Annual (2 months free, 12 months upfront) | Perks |
| --- | --- | --- | --- |
| **Pro** | $18/mo ($20 credit) | $180/yr ($216 upfront credit) | +12% Auto Top-Up refills, VAT/tax-ID invoices |
| **Studio** | $49/mo ($55 credit) | **$490/yr ($588 upfront credit)** | Zero monthly reset on annual pool, up to 25 free team seats |
| **Team & Agency** | $149/mo ($167 credit) | **$1,490/yr ($1,788 upfront credit)** | Zero monthly reset on annual pool, up to 25 free team seats, white-label API |

- **Agencies & production studios:** [genmagic.co/agencies](https://genmagic.co/agencies)
- **White-label AI video & image API (unbranded outputs, `X-Cost-Cents` per-call headers):** [genmagic.co/white-label-ai-video-api](https://genmagic.co/white-label-ai-video-api)
- **Claude & Gemini Agent SDKs:** `npm install claude-agent-sdk-genmagic google-adk-genmagic` / `pip install google-adk-genmagic`
