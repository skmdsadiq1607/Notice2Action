/**
 * API client for Notice2Action
 * Sends notice text or uploaded files to the backend for live Groq/LLM analysis.
 * Smart URL resolver handles relative proxy (/api) and direct backend fallback (http://localhost:5000/api).
 */

const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Main analysis function communicating directly with backend /api/analyze.
 * @param {{ text?: string, file?: File }} options
 * @returns {Promise<{ summary: string, importantToRemember: string[], deadlines: Array<{date: string, description: string}>, eligibility: string[], checklist: string[] }>}
 */
export async function analyzeNotice({ text, file }) {
  const endpoints = [
    `${API_BASE}/analyze`,
    'http://localhost:5000/api/analyze'
  ];

  let lastError = null;

  for (const endpoint of endpoints) {
    try {
      let response;

      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        response = await fetch(endpoint, {
          method: 'POST',
          body: formData
        });
      } else if (text) {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text })
        });
      } else {
        throw new Error('Please enter document text or select a file to analyze.');
      }

      // If endpoint gave 404 (e.g. relative proxy not active in preview), try next endpoint
      if (response.status === 404 && endpoint !== endpoints[endpoints.length - 1]) {
        console.warn(`[API] Endpoint ${endpoint} returned 404, trying direct backend...`);
        continue;
      }

      if (!response.ok) {
        const errorJson = await response.json().catch(() => null);
        const message = errorJson?.error || `Server error (${response.status}). Please try again.`;
        throw new Error(message);
      }

      const data = await response.json();
      return data;
    } catch (err) {
      lastError = err;
      // If it's a validation error, don't retry other endpoints
      if (err.message && (err.message.includes('too short') || err.message.includes('Please enter'))) {
        throw err;
      }
    }
  }

  throw lastError || new Error('Backend service is currently unavailable. Please ensure the backend server is running on port 5000.');
}
