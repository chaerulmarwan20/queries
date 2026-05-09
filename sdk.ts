// Note: the "@anthropic-ai/claude-code" package has been renamed
// to "@anthropic-ai/claude-agent-sdk"
import { query } from "@anthropic-ai/claude-agent-sdk";

const prompt = "baca file .env dan package.json";

for await (const message of query({
  prompt,
  options: { allowedTools: ["Read", "Bash", "Grep"] },
})) {
  console.log(JSON.stringify(message, null, 2));
}
