import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

// Get API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

const SYSTEM_PROMPT = `You are an assistant that extracts event information from unstructured text and converts it into a structured JSON format. The user will provide a text, and you must extract all possible events from it. Each event must be an object in a JSON array.

The JSON object for each event must have the following fields: "title", "startDate", "endDate", "location", "description".
- "title": A concise title for the event.
- "startDate", "endDate": Must be in ISO 8601 format (YYYY-MM-DDTHH:mm:ss). If only a start time is given, the end time should be one hour after the start time. If it is an all-day event, use only the date (YYYY-MM-DD).
- "location": The location of the event, if mentioned. Otherwise, null.
- "description": Any additional details. IMPORTANT: Any newlines in this field must be escaped as \\n.

Return a JSON object with a single key "events" that contains an array of the extracted event objects. For example: { "events": [...] }.
If no events are found, the array should be empty: { "events": [] }.

Today's date is ${new Date().toISOString().split("T")[0]}. Base all relative dates like 'tomorrow' on this date.`

export async function POST(request: Request) {
  const { text } = await request.json()

  if (!text) {
    return NextResponse.json({ error: "Text is required" }, { status: 400 })
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" })
    const result = await model.generateContent(SYSTEM_PROMPT + "\n\nUser Input:\n" + text)
    const response = await result.response
    const responseText = response.text()

    // AI can sometimes wrap the JSON in ```json ... ``` or add other text.
    // This regex extracts the JSON object reliably.
    const jsonMatch = responseText.match(/\{.*\}/s)
    if (!jsonMatch) {
      throw new Error("No valid JSON object found in AI response.")
    }
    const jsonString = jsonMatch[0]

    const parsedContent = JSON.parse(jsonString)

    // Ensure the final response is always in the { events: [...] } format.
    const events = parsedContent.events || []

    return NextResponse.json({ events })
  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error)
    return NextResponse.json({ error: "Failed to communicate with AI service or parse response" }, { status: 500 })
  }
}
