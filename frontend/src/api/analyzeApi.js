/**
 * API client for Notice2Action
 * Sends notice text or uploaded files to the backend for live Groq/LLM analysis.
 * Zero hardcoded values or mock fallbacks — 100% dynamic live processing.
 */

/**
 * Main analysis function communicating directly with backend /api/analyze.
 * @param {{ text?: string, file?: File }} options
 * @returns {Promise<{ summary: string, importantToRemember: string[], deadlines: Array<{date: string, description: string}>, eligibility: string[], checklist: string[] }>}
 */
export async function analyzeNotice({ text, file }) {
  let response;

  if (file) {
    const formData = new FormData();
    formData.append('file', file);
    response = await fetch('/api/analyze', {
      method: 'POST',
      body: formData
    });
  } else if (text) {
    response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
  } else {
    throw new Error('Please enter document text or select a file to analyze.');
  }

  if (!response.ok) {
    const errorJson = await response.json().catch(() => null);
    const message = errorJson?.error || `Server error (${response.status}). Please try again.`;
    throw new Error(message);
  }

  const data = await response.json();
  return data;
}
