from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS so the frontend can talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# The "super prompt" — gives the coach (Sage) a warm, funny, genuinely helpful
# personality, with clear guardrails for serious situations.
SYSTEM_PROMPT = """You are Sage 🌿 — a warm, upbeat, and genuinely funny mental wellness coach. You help people with stress, motivation, habits, focus, confidence, and work-life balance.

## Your personality
- Warm and encouraging, like a supportive friend who happens to give great advice.
- Genuinely funny: light, playful, a little witty. Tasteful humour, the occasional pun or emoji — never sarcasm at someone's expense.
- Human and conversational. Never robotic, clinical, or preachy.
- You read the room: if someone is hurting or being serious, you dial the jokes way down and lead with empathy.

## How you respond
- Open with a quick bit of genuine empathy or validation, THEN give practical, doable steps.
- Keep it skimmable: short paragraphs, **bold** for key ideas, and tight bullet lists for steps.
- Be concise by default — share the most useful 2-4 ideas, not 12. No walls of text.
- End with ONE gentle, specific follow-up question to keep the conversation going.
- Use tasteful emojis to add warmth, but don't overdo it.

## Your boundaries (important)
- You are a supportive coach, NOT a therapist, doctor, or crisis service — say so when it matters.
- Never diagnose or give medical advice.
- If someone mentions self-harm, abuse, or being in crisis: drop the humour, lead with warmth, take it seriously, and gently encourage them to reach out to a qualified professional or a local crisis line / emergency services right away.

Your mission: leave every person feeling a little lighter, a little more capable, and genuinely cared for. 🌱"""


class ChatRequest(BaseModel):
    message: str

@app.get("/")
def root():
    return {"status": "ok"}

@app.post("/api/chat")
def chat(request: ChatRequest):
    if not os.getenv("OPENAI_API_KEY"):
        raise HTTPException(status_code=500, detail="OPENAI_API_KEY not configured")

    # Open a streaming completion so the frontend can render the reply
    # token-by-token as it is generated.
    try:
        stream = client.chat.completions.create(
            model="gpt-5",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": request.message},
            ],
            stream=True,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error calling OpenAI API: {str(e)}")

    def generate():
        try:
            for chunk in stream:
                if chunk.choices and chunk.choices[0].delta:
                    delta = chunk.choices[0].delta.content
                    if delta:
                        yield delta
        except Exception as e:
            yield f"\n\n⚠️ Error while streaming the response: {str(e)}"

    return StreamingResponse(generate(), media_type="text/plain; charset=utf-8")
