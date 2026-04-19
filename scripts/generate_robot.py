import asyncio
import base64
import os
from pathlib import Path

from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT = Path(__file__).resolve().parent.parent
load_dotenv(ROOT / "backend" / ".env")

OUT_PATH = ROOT / "frontend" / "public" / "robot-mascot.png"


async def _one_shot() -> bool:
    api_key = os.getenv("EMERGENT_LLM_KEY")
    if not api_key:
        raise RuntimeError("EMERGENT_LLM_KEY missing")

    chat = LlmChat(
        api_key=api_key,
        session_id="robot-mascot-d2c",
        system_message="You are an elite 3D character illustrator.",
    )
    chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
        modalities=["image", "text"]
    )

    prompt = (
        "A single cute chubby 3D cartoon robot mascot, front view, full body head to toe. "
        "Soft matte off-white / light gray plastic body with subtle ambient occlusion, "
        "friendly oversized rounded-square head with a big glowing cyan-to-purple-to-pink gradient visor "
        "and two bright glowing white round eyes, short stubby arms held forward and slightly apart at chest height "
        "as if supporting a tablet (but there is NO tablet, NO object in hands, just empty open hands), "
        "short stubby legs with small feet, slight articulated joints, Pixar / Apple hero render style. "
        "Pure solid #000000 black background (no floor, no shadow plate, no scene). "
        "Centered composition, full body visible with padding, clean studio lighting, "
        "soft cyan and magenta rim lights. 1:1 square, photoreal 3D render, crisp edges, no text."
    )

    msg = UserMessage(text=prompt)
    text, images = await asyncio.wait_for(
        chat.send_message_multimodal_response(msg), timeout=90
    )
    print("Text:", (text or "")[:120])
    if not images:
        return False
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    img_bytes = base64.b64decode(images[0]["data"])
    OUT_PATH.write_bytes(img_bytes)
    print(f"Saved {len(img_bytes)} bytes to {OUT_PATH}")
    return True


async def main() -> None:
    for attempt in range(1, 9):
        print(f"=== attempt {attempt} ===")
        try:
            if await _one_shot():
                return
        except asyncio.TimeoutError:
            print("timeout, retrying")
        except Exception as e:
            print(f"fail: {str(e)[:140]}")
        await asyncio.sleep(5)
    print("GAVE UP")


if __name__ == "__main__":
    asyncio.run(main())

