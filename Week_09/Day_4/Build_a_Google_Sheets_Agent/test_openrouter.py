import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(api_key=os.getenv("API_KEY"), base_url="https://openrouter.ai/api/v1")

response = client.chat.completions.create(
    model="google/gemini-3.1-flash-lite",
    messages=[{"role": "user", "content": "Réponds simplement : Bonjour"}],
    max_tokens=512,
)

print(response.choices[0].message.content)
