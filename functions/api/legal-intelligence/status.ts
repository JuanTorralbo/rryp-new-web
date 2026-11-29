import { apiJson } from "../../../src/lib/http-json";

interface Env {
  GROQ_API_KEY?: string;
}

export const onRequestGet = ({ env }: { env: Env }) =>
  apiJson({ connected: Boolean(env.GROQ_API_KEY), provider: "Groq GPT-OSS 120B" });
