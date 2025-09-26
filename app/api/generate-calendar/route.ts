import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { createClient } from "redis"
import { randomUUID } from "crypto"

// Get API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

const SYSTEM_PROMPT = `You are an assistant that extracts event information from unstructured text and converts it into a structured JSON format. The user will provide a text, and you must extract all possible events from it. Each event must be an object in a JSON array.

The JSON object for each event must have the following fields: "title", "startDate", "endDate", "location", "description".
- "title": A concise title for the event.
- "startDate", "endDate": Must be in ISO 8601 format (YYYY-MM-DDTHH:mm:ss). If only a start time is given, the end time should be one hour after the start time. If it is an all-day event, use only the date (YYYY-MM-DD).
- "location": The location of the event, if mentioned. Otherwise, null.
- "description": Any additional details. All special characters, especially newlines, inside this string field MUST be properly escaped (e.g., newlines as \n).

Your response MUST be a single, valid JSON object and nothing else. Do not include any explanatory text before or after the JSON object.
The JSON object must have a single key "events" that contains an array of the extracted event objects. For example: { "events": [...] }.
If no events are found, the array should be empty: { "events": [] }.

Today's date is ${new Date().toISOString().split("T")[0]}. Base all relative dates like 'tomorrow' on this date.`

const languageMap = {
  ko: "Korean",
  en: "English",
  ja: "Japanese",
  "zh-CN": "Simplified Chinese",
  "zh-TW": "Traditional Chinese",
}

export async function POST(request: Request) {
  const { text, type, language = "ko" } = await request.json()

  if (!text) {
    return NextResponse.json({ error: "Text is required" }, { status: 400 })
  }

  const responseLanguage = languageMap[language as keyof typeof languageMap] || "Korean"
  const finalPrompt = `${SYSTEM_PROMPT}\n\nIMPORTANT: Please write your entire response in ${responseLanguage}.\n\nUser Input:\n${text}`

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })
    const result = await model.generateContent(finalPrompt)
    const response = await result.response
    const responseText = response.text()

    const jsonMatch = responseText.match(/\{.*\}/s)
    if (!jsonMatch) {
      throw new Error("No valid JSON object found in AI response.")
    }
    const jsonString = jsonMatch[0]

    const parsedContent = JSON.parse(jsonString)
    const events = parsedContent.events || []

    // --- Database Logging (Fire-and-forget) ---
    if (process.env.REDIS_URL) {
      // No `await` here to avoid blocking the response
      ;(async () => {
        try {
          const redisClient = createClient({ url: process.env.REDIS_URL })
          redisClient.on("error", (err) => console.error("Redis Client Error", err))
          await redisClient.connect()

          const logId = randomUUID()
          const log = {
            id: logId,
            createdAt: new Date().toISOString(),
            inputType: type || "text",
            inputData: typeof text === 'string' ? text.slice(0, 500) : "", // Log a snippet
            outputData: JSON.stringify(events),
            isSuccess: true,
            userAgent: request.headers.get("user-agent") || "",
          }
          await redisClient.set(`log:${logId}`, JSON.stringify(log))
          await redisClient.quit()
        } catch (err) {
          console.error("Failed to save log to Redis:", err)
        }
      })()
    }
    // --- End of Logging ---

    return NextResponse.json({ events })
  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error)
    return NextResponse.json({ error: "Failed to communicate with AI service or parse response" }, { status: 500 })
  }
}