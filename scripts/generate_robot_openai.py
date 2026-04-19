"""Generate robot mascot via OpenAI gpt-image-1 (more reliable gateway)."""
import asyncio
import os
from pathlib import Path

from dotenv import load_dotenv
from emergentintegrations.llm.openai.image_generation import OpenAIImageGeneration

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / "backend" / ".env")

OUT_PATH = ROOT / "frontend" / "public" / "robot-mascot.png"

PROMPT = (
    "A single cute chubby 3D cartoon robot mascot, front view, full body from head to toe. "
    "Soft matte off-white / light gray plastic body with subtle ambient occlusion, "
    "friendly oversized rounded-square head with a big glowing cyan-to-purple-to-pink gradient visor "
    "and two bright glowing white round eyes, short stubby arms held forward and slightly apart "
    "at chest height as if gently supporting a tablet (but there is NO tablet and NO object in hands, "
    "just empty open friendly hands), short stubby legs with small feet, slight articulated joints. "
    "Pixar / Apple hero render style, photoreal 3D render, soft cyan and magenta rim lights, "
    "clean product-shot lighting. Pure solid #000000 black background (no floor, no shadow plate, no scene). "
    "Centered composition, full body visible with padding on all sides, 1:1 square, crisp edges, no text anywhere."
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
                timeout=120,
            )
            if images:
                OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
                OUT_PATH.write_bytes(images[0])
                print(f"Saved {len(images[0])} bytes to {OUT_PATH}")
                return
        except asyncio.TimeoutError:
            print("timeout, retry")
        except Exception as e:
            print(f"fail: {str(e)[:160]}")
        await asyncio.sleep(4)
    print("GAVE UP")


if __name__ == "__main__":
    asyncio.run(main())
