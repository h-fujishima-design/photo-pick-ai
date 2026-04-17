import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

interface PhotoInput {
  name: string;
  dataUrl: string;
}

interface PhotoScore {
  name: string;
  score: number;
  faceCount: number;
  smileQuality: number;
  sharpness: number;
  notes: string;
  selected: boolean;
}

async function scorePhoto(photo: PhotoInput): Promise<PhotoScore> {
  const base64 = photo.dataUrl.split(",")[1];
  const mediaType = (photo.dataUrl.split(";")[0].split(":")[1] || "image/jpeg") as
    | "image/jpeg"
    | "image/png"
    | "image/gif"
    | "image/webp";

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mediaType, data: base64 },
          },
          {
            type: "text",
            text: `You are a photo quality analyst for summer camp photos. Analyze this photo and respond ONLY with a JSON object — no markdown, no explanation.

JSON format:
{
  "faceCount": <number of visible faces, 0 if none>,
  "smileQuality": <0-10, average smile/expression quality of faces shown>,
  "sharpness": <0-10, overall focus and image clarity>,
  "score": <0-10, overall photo quality for camp album use>,
  "notes": "<one short sentence about what makes this photo good or bad>"
}`,
          },
        ],
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text.trim() : "";

  try {
    const parsed = JSON.parse(text);
    return {
      name: photo.name,
      score: Number(parsed.score) || 0,
      faceCount: Number(parsed.faceCount) || 0,
      smileQuality: Number(parsed.smileQuality) || 0,
      sharpness: Number(parsed.sharpness) || 0,
      notes: String(parsed.notes || ""),
      selected: false,
    };
  } catch {
    return {
      name: photo.name,
      score: 0,
      faceCount: 0,
      smileQuality: 0,
      sharpness: 0,
      notes: "Could not parse AI response",
      selected: false,
    };
  }
}

function selectBalanced(scored: PhotoScore[], selectCount: number): PhotoScore[] {
  // Sort by score descending
  const sorted = [...scored].sort((a, b) => b.score - a.score);

  // Take top N, but ensure we don't pick all from same cluster:
  // simple approach — pick every-other from sorted list if we have enough
  const selected: PhotoScore[] = [];
  const pool = sorted.filter((p) => p.faceCount > 0 && p.score >= 5);
  const lowQuality = sorted.filter((p) => p.faceCount === 0 || p.score < 5);

  // Fill from good pool first, then low quality if needed
  const combined = [...pool, ...lowQuality];
  for (const photo of combined) {
    if (selected.length >= selectCount) break;
    selected.push({ ...photo, selected: true });
  }

  const selectedNames = new Set(selected.map((p) => p.name));
  return scored.map((p) =>
    selectedNames.has(p.name) ? { ...p, selected: true } : p
  );
}

export async function POST(request: Request) {
  try {
    const { photos, selectCount } = await request.json() as {
      photos: PhotoInput[];
      studentCount: number;
      selectCount: number;
    };

    if (!photos || photos.length === 0) {
      return Response.json({ error: "No photos provided" }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return Response.json(
        { error: "ANTHROPIC_API_KEY is not set. Add it to your .env.local file." },
        { status: 500 }
      );
    }

    // Analyze photos sequentially to respect rate limits
    const scored: PhotoScore[] = [];
    for (const photo of photos) {
      const result = await scorePhoto(photo);
      scored.push(result);
    }

    const count = Math.min(selectCount || 20, photos.length);
    const results = selectBalanced(scored, count);

    return Response.json({ results });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return Response.json({ error: message }, { status: 500 });
  }
}
