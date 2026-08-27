import { config } from '../config/config.js';
import { getSpecializationByKeyword } from '../data/specializations.js';

/**
 * SMART DOCTOR FINDER — AI service layer.
 *
 * Strategy:
 *   1. If an AI API URL is configured (Ollama OpenAI-compatible endpoint or
 *      any OpenAI-compatible API), ask the model to recommend a
 *      specialization ONLY. The model is explicitly told NOT to diagnose
 *      or prescribe.
 *   2. If the AI call fails or times out, fall back to a built-in
 *      rule-based keyword matcher so the demo always works.
 *
 * The AI NEVER diagnoses the patient and NEVER prescribes medication.
 */

const DEFAULT_DISCLAIMER =
  'AI suggestions are informational only and are not a medical diagnosis. Please consult a qualified doctor before making any health decision.';

const PROMPT = `You are a medical navigation assistant. Based ONLY on the user's description, recommend the single most appropriate medical SPECIALIZATION from this exact list:
["General Physician", "Cardiologist", "Dermatologist", "Pediatrician", "Dentist", "Orthopedic", "Neurologist", "Gynecologist"]

Rules:
- NEVER diagnose the user.
- NEVER prescribe medication.
- NEVER recommend specific treatments.
- Respond with ONLY a JSON object: {"specialization":"One of the list values"}.
- If unsure, respond {"specialization":"General Physician"}.

User description: "__USER_INPUT__"`;

const VALID_SPECIALIZATIONS = new Set([
  'General Physician',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Dentist',
  'Orthopedic',
  'Neurologist',
  'Gynecologist',
]);

const parseModelResponse = (raw) => {
  const text = String(raw || '').trim();
  const match = text.match(/\{"specialization"\s*:\s*"([^"]+)"\}/);
  if (!match) return null;
  const name = match[1];
  return VALID_SPECIALIZATIONS.has(name) ? name : null;
};

const callAIModel = async (userInput) => {
  const { provider, apiUrl, model, apiKey, timeoutMs } = config.ai;
  if (!apiUrl) return null;

  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const endpoint = `${apiUrl.replace(/\/$/, '')}/chat/completions`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content:
              'You recommend a medical specialization only. Never diagnose or prescribe.',
          },
          { role: 'user', content: PROMPT.replace('__USER_INPUT__', userInput) },
        ],
        temperature: 0.2,
        max_tokens: 60,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    return parseModelResponse(content);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
};

export const recommendSpecialization = async (userInput) => {
  const text = String(userInput || '').trim();
  if (!text) {
    return { recommended: null, source: 'rules', disclaimer: DEFAULT_DISCLAIMER };
  }

  // 1. Try the configured AI model (Ollama / OpenAI-compatible).
  if (config.ai.provider !== 'none' || config.ai.apiUrl) {
    const aiResult = await callAIModel(text);
    if (aiResult) {
      return {
        recommended: aiResult,
        source: 'ai',
        provider: config.ai.provider || 'custom',
        model: config.ai.model,
        disclaimer: DEFAULT_DISCLAIMER,
      };
    }
  }

  // 2. Rule-based fallback — guaranteed to work offline / during demo.
  const ruleResult = getSpecializationByKeyword(text);
  return {
    recommended: ruleResult.name,
    source: 'rules',
    disclaimer: DEFAULT_DISCLAIMER,
  };
};
