/**
 * Zapier "Code by Zapier" Step + GenMagic Unified Video API (Shopify Product Launch -> 6s Clip).
 *
 * Works alongside the public GenMagic Zapier app (https://zapier.com/apps/genmagic/integrations)
 * or standalone inside any Zapier Code step with your GENMAGIC_API_KEY.
 * Get a free API key ($0.50 credit): https://genmagic.co/get-api-key?utm_source=github&utm_medium=workflow-template&utm_campaign=16-zapier-webhook-shopify-product-video
 *
 * Input Data fields in Zapier:
 *   - api_key: your gm_live_... key
 *   - product_title: e.g. {{Shopify New Product -> Title}}
 *   - image_url: e.g. {{Shopify New Product -> Featured Image Src}}
 */
const prompt = `Commercial 9:16 product reveal video for ${inputData.product_title}, crisp lighting, smooth studio motion`;

const res = await fetch("https://genmagic.co/api/v1/videos", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${inputData.api_key}`,
    "Content-Type": "application/json",
    "X-GenMagic-Client": "zapier-code-template/16",
  },
  body: JSON.stringify({
    model: "google/veo-3.1-lite",
    prompt,
    image_url: inputData.image_url || undefined,
    aspect_ratio: "9:16",
    duration: 6,
    sound: true,
  }),
});

const job = await res.json();
output = {
  job_id: job.id,
  status: job.status,
  poll_url: `https://genmagic.co/api/v1/videos/${job.id}`,
  cost_cents: res.headers.get("X-Cost-Cents") || null,
};
