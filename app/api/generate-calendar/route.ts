import { NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You are an assistant that extracts event information from unstructured text and converts it into a structured JSON format. The user will provide a text, and you must extract all possible events from it. Each event must be an object in a JSON array.

The JSON object for each event must have the following fields: "title", "startDate", "endDate", "location", "description".
- "title": A concise title for the event.
- "startDate", "endDate": Must be in ISO 8601 format (YYYY-MM-DDTHH:mm:ss). If only a start time is given, the end time should be one hour after the start time. If it is an all-day event, use only the date (YYYY-MM-DD).
- "location": The location of the event, if mentioned. Otherwise, null.
- "description": Any additional details, including the original text snippet for context.

If no events are found, return an empty array [].

Today's date is ${new Date().toISOString().split('T')[0]}. Base all relative dates like 'tomorrow' on this date.`

export async function POST(request: Request) {
  const { text } = await request.json()

  if (!text) {
    return NextResponse.json({ error: "Text is required" }, { status: 400 })
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5-nano", // Or another suitable model
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: text },
      ],
    })

    const content = completion.choices[0].message.content
    if (!content) {
      return NextResponse.json({ error: "AI failed to generate a response" }, { status: 500 })
    }

    // The response from the AI should be a JSON string, which we parse.
    // The expected format is { "events": [...] }
    const parsedContent = JSON.parse(content)

    // The prompt asks for an array, but the model might wrap it in an object.
    // We ensure the final response is always in the { events: [...] } format.
    const events = Array.isArray(parsedContent) ? parsedContent : parsedContent.events || []

    return NextResponse.json({ events })
  } catch (error) {
    console.error("Error calling OpenAI API:", error)
    return NextResponse.json({ error: "Failed to communicate with AI service" }, { status: 500 })
  }
}
