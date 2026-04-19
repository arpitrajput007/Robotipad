"""Regenerate robot with sharper robotic body, then chroma-key the black bg to transparent."""
import asyncio
import os
from pathlib import Path

from dotenv import load_dotenv
from PIL import Image
from emergentintegrations.llm.openai.image_generation import OpenAIImageGeneration

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / "backend" / ".env")

OUT_PATH = ROOT / "frontend" / "public" / "robot-mascot.png"

PROMPT = (
    "A sleek, ANGULAR, HARD-SURFACE 3D robot mascot — futuristic mecha design, not chubby, "
    "sharp geometric plates and visible panel seams, exposed mechanical joints at shoulders, "
    "elbows and knees, precise chamfered edges. Front view, full body from head to feet, centered. "
    "The robot holds a LARGE HORIZONTAL LANDSCAPE tablet at chest height in BOTH HANDS, "
    "clearly visible angular articulated hands/fingers wrapping around the tablet's left and right edges. "
    "Tablet screen is PURE MATTE BLACK (#000000), completely blank, no text, no UI, no reflections "
    "— just a solid black landscape rectangle (content will be composited on top later). "
    "Robot body: matte white ceramic / brushed aluminum plating with crisp panel lines, subtle cyan accent lighting "
    "along seams; robotic rectangular head with a wide glossy dark visor that has a cyan-to-purple-to-pink gradient "
    "glow at the edges (eyes not required — the visor is enough). Small neck articulation visible. "
    "Short armored legs with mechanical feet. "
    "Pixar / Apple hero render quality, photoreal 3D render, soft cyan and magenta rim lights, "
    "crisp studio lighting highlighting edges. "
    "Pure solid #000000 black background (no floor, no shadow plate, no scene — just the robot on black). "
    "1:1 square frame, crisp edges, no text anywhere, no logos."
)


async def _generate() -> bytes | None:
    api_key = os.getenv("EMERGENT_LLM_KEY")
    if not api_key:
        raise RuntimeError("EMERGENT_LLM_KEY missing")
    gen = OpenAIImageGeneration(api_key=api_key)
    for attempt in range(1, 5):
        print(f"attempt {attempt}")
        try:
            images = await asyncio.wait_for(
                gen.generate_images(
                    prompt=PROMPT, model="gpt-image-1", number_of_images=1
                ),
                timeout=140,
            )
            if images:
                return images[0]
        except asyncio.TimeoutError:
            print("timeout, retry")
        except Exception as e:
            print(f"fail: {str(e)[:180]}")
        await asyncio.sleep(4)
    return None


def chroma_key_black(png_bytes: bytes, threshold: int = 18) -> bytes:
    """Convert pixels where max(r,g,b) <= threshold to fully transparent,
    and soften the alpha of dark pixels near the threshold for smooth edges."""
    from io import BytesIO
    src = Image.open(BytesIO(png_bytes)).convert("RGBA")
    w, h = src.size
    px = src.load()
    for y in range(h):
        for x in range(w):
            r, g, b, _a = px[x, y]
            lum = max(r, g, b)
            if lum <= threshold:
                px[x, y] = (0, 0, 0, 0)
            elif lum <= threshold + 28:
                # soft falloff for anti-aliased edges
                a = int(((lum - threshold) / 28) * 255)
                px[x, y] = (r, g, b, a)
    out = BytesIO()
    src.save(out, format="PNG", optimize=True)
    return out.getvalue()


async def main() -> None:
    raw = await _generate()
    if not raw:
        print("GAVE UP")
        return
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    # Save pre-processing copy for debugging
    (OUT_PATH.parent / "robot-mascot-raw.png").write_bytes(raw)
    keyed = chroma_key_black(raw, threshold=20)
    OUT_PATH.write_bytes(keyed)
    print(f"Saved keyed {len(keyed)} bytes to {OUT_PATH}")


if __name__ == "__main__":
    asyncio.run(main())
