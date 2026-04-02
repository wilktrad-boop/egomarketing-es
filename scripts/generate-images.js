import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";
import { config } from "dotenv";

config();

const API_TOKEN = process.env.REPLICATE_API_TOKEN;
const IMG_DIR = join(process.cwd(), "src", "assets", "img");

const IMAGES = [
  {
    name: "hero-marketing.webp",
    prompt: "Modern digital marketing agency office in Barcelona, professional workspace with multiple screens showing analytics dashboards and data, warm golden lighting, navy blue and gold color scheme, cinematic photography, ultra high quality, no text no logos",
  },
  {
    name: "seo.webp",
    prompt: "Abstract visualization of search engine optimization, interconnected nodes and data flowing upward, navy blue and golden amber color palette, modern minimal corporate illustration style, clean composition, no text",
  },
  {
    name: "sem-google-ads.webp",
    prompt: "Digital advertising campaign dashboard on a sleek monitor, pay-per-click analytics with charts and graphs, professional marketing office setting, navy and gold tones, modern photography, no text no logos",
  },
  {
    name: "redes-sociales.webp",
    prompt: "Creative social media content creation workspace, flat lay with smartphone tablet and creative tools, vibrant and professional, navy blue and gold accent colors, modern product photography, no text no logos",
  },
  {
    name: "marketing-contenidos.webp",
    prompt: "Professional content creation setup with laptop showing a blog editor, coffee cup, notebook and pen, warm golden light, clean modern desk, navy and gold tones, editorial photography style, no text no logos",
  },
  {
    name: "diseno-web.webp",
    prompt: "Modern responsive web design displayed on multiple devices laptop tablet phone, clean UI wireframes, navy blue and gold color scheme, professional tech photography, no text no logos",
  },
  {
    name: "email-marketing.webp",
    prompt: "Email marketing campaign visualization, floating email envelopes with analytics data, abstract modern illustration, navy blue and golden color palette, clean corporate design, no text no logos",
  },
  {
    name: "og-default.webp",
    prompt: "Modern digital marketing concept with abstract geometric shapes, navy blue background with golden accent elements, professional corporate banner style, clean minimal design, 1200x630 aspect ratio, no text no logos",
  },
];

async function createPrediction(prompt) {
  const response = await fetch("https://api.replicate.com/v1/predictions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      version: "black-forest-labs/flux-1.1-pro",
      input: {
        prompt: prompt,
        aspect_ratio: "16:9",
        output_format: "webp",
        output_quality: 85,
        safety_tolerance: 2,
        prompt_upsampling: true,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Replicate API error: ${response.status} - ${err}`);
  }

  return response.json();
}

async function pollPrediction(id) {
  const maxAttempts = 60;
  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(
      `https://api.replicate.com/v1/predictions/${id}`,
      {
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      }
    );
    const prediction = await response.json();

    if (prediction.status === "succeeded") {
      return prediction.output;
    }
    if (prediction.status === "failed" || prediction.status === "canceled") {
      throw new Error(`Prediction ${prediction.status}: ${prediction.error}`);
    }

    // Wait 3 seconds between polls
    await new Promise((r) => setTimeout(r, 3000));
  }
  throw new Error("Prediction timed out");
}

async function downloadImage(url, filepath) {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  await writeFile(filepath, Buffer.from(buffer));
}

async function main() {
  if (!API_TOKEN) {
    console.error("REPLICATE_API_TOKEN not found in .env");
    process.exit(1);
  }

  if (!existsSync(IMG_DIR)) {
    await mkdir(IMG_DIR, { recursive: true });
  }

  console.log(`Generating ${IMAGES.length} images...\n`);

  for (const img of IMAGES) {
    const filepath = join(IMG_DIR, img.name);

    if (existsSync(filepath)) {
      console.log(`[SKIP] ${img.name} already exists`);
      continue;
    }

    try {
      console.log(`[GEN]  ${img.name}...`);
      const prediction = await createPrediction(img.prompt);
      console.log(`       Prediction ${prediction.id} created, waiting...`);
      const output = await pollPrediction(prediction.id);

      // output can be a string URL or array of URLs
      const imageUrl = Array.isArray(output) ? output[0] : output;
      await downloadImage(imageUrl, filepath);
      console.log(`[OK]   ${img.name} saved`);
    } catch (error) {
      console.error(`[ERR]  ${img.name}: ${error.message}`);
    }

    // Rate limit: wait 12s between requests
    await new Promise((r) => setTimeout(r, 12000));
  }

  console.log("\nDone!");
}

main();
