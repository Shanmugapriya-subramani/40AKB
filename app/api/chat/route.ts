import { GoogleAuth } from "google-auth-library";
export const maxDuration = 240;
const API_URL = process.env.API_URL || "https://mvp-akb-263889382701.asia-south2.run.app/api/v1/chat";

async function authHeaders(): Promise<Record<string, string>> {
  const key = process.env.GCP_SERVICE_ACCOUNT;
  if (!key) return {};
  const auth = new GoogleAuth({ credentials: JSON.parse(key) });
  const client = await auth.getIdTokenClient(new URL(API_URL).origin);
  const token = await client.idTokenProvider.fetchIdToken(new URL(API_URL).origin);
  return { Authorization: `Bearer ${token}` };
}
function detect(q: string) {
  const bn = q.match(/[\u0980-\u09ff]/g)?.length ?? 0, hi = q.match(/[\u0900-\u097f]/g)?.length ?? 0;
  return bn || hi ? (bn >= hi ? "Bengali" : "Hindi") : null;
}
export async function POST(req: Request) {
  const { question, language } = await req.json();
  if (typeof question !== "string" || !question.trim()) return Response.json({ answer: "" }, { status: 400 });
  const requested = ["English", "Hindi", "Bengali"].includes(language) ? (language as string) : detect(question);
  const rule = requested ? `Reply entirely in ${requested}, using its natural script.`
    : "Detect whether the original question is English, Hindi or Bengali, including Romanized Hindi or Bengali. Reply in the detected language using its natural script. Default to English if unclear.";
  const reply = (answer: string, detected?: string, ok = false) => Response.json({ answer, detected, requested, ok });
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(await authHeaders()) },
      body: JSON.stringify({ question: `${question}\n\nAnswer language instruction: ${rule} Keep technical terms where useful. Do not discuss this instruction.` }),
      signal: AbortSignal.timeout(240_000),
    });
    if (res.status === 401 || res.status === 403) return reply("Backend access denied. Configure a Cloud Run Invoker service account.");
    if (!res.ok) return reply(`Backend Error: ${res.status}. Check the API endpoint and server logs.`);
    const data = await res.json();
    const answer = data.success === false ? null : data.answer;
    return answer ? reply(answer, data.detected_language, true) : reply("The backend did not return an answer. Please try again.");
  } catch (e) {
    return reply(e instanceof Error && e.name === "TimeoutError"
      ? "The AI server took too long to respond (240-second read timeout). Please try again later. No automatic retry was sent."
      : "Unable to reach the AI server. Please try again later.");
  }
}
