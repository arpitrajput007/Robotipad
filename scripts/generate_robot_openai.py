"""Regenerate robot mascot with arms clearly extended holding a landscape tablet."""
import asyncio
import os
from pathlib import Path

from dotenv import load_dotenv
from emergentintegrations.llm.openai.image_generation import OpenAIImageGeneration

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / "backend" / ".env")

OUT_PATH = ROOT / "frontend" / "public" / "robot-mascot.png"

PROMPT = (
    "A cute chubby 3D cartoon robot mascot, centered, front view. "
    "The robot is holding a LARGE HORIZONTAL LANDSCAPE tablet (like an iPad Pro in landscape mode) "
    "with BOTH HANDS clearly visible gripping the left and right edges of the tablet at chest height. "
    "Robot arms are clearly extended forward and to the sides — hands/fingers visible wrapping around the tablet's edges. "
    "The tablet screen is PURE SOLID BLACK (#000000), completely blank, matte, no text, no UI, no icons, no reflection — "
    "just a solid black rectangle that occupies the full landscape tablet area (we will composite a dashboard on top later). "
    "Robot body: soft matte off-white / light gray plastic, friendly oversized rounded-square head with big glowing "
    "cyan-to-purple-to-pink gradient visor and two bright glowing white round eyes, "
    "small antenna on top, short stubby legs with small feet slightly visible at the bottom. "
    "Full body visible from head to feet with comfortable padding. "
    "Pixar / Apple hero render style, photoreal 3D, soft cyan and magenta rim lights, clean studio lighting. "
    "Pure solid #000000 black background (no floor, no shadow plate, no scene). "
    "1:1 square frame, centered composition, crisp edges, no text anywhere."
)


async def main() -> None:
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
                OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
                OUT_PATH.write_bytes(images[0])
                print(f"Saved {len(images[0])} bytes to {OUT_PATH}")
                return
        except asyncio.TimeoutError:
            print("timeout, retry")
        except Exception as e:
            print(f"fail: {str(e)[:180]}")
        await asyncio.sleep(4)
    print("GAVE UP")


if __name__ == "__main__":
    asyncio.run(main())
