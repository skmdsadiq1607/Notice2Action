/**
 * JSON Schema definition and validator for Notice2Action analysis output.
 * 
 * Expected shape:
 * {
 *   "summary": string (3-5 sentences, plain language),
 *   "deadlines": Array<{ "date": string, "description": string }>,
 *   "eligibility": Array<string>,
 *   "checklist": Array<string>
 * }
 */

export const analysisJsonStructure = {
  summary: "string (3-5 plain-language sentences summarizing the notice)",
  deadlines: [
    {
      date: "string (e.g. 'October 15, 2024' or 'Within 30 days of receipt')",
      description: "string (what action or consequence is tied to this date)"
    }
  ],
  eligibility: ["string (conditions, qualifications, or requirements needed)"],
  checklist: ["string (concrete, ordered action step the recipient must take)"]
};

/**
 * Validates and sanitizes the parsed JSON object from the LLM.
 * @param {any} data - The parsed JSON object to validate.
 * @returns {{ valid: boolean, data?: object, errors?: string[] }}
 */
export function validateAnalysisResult(data) {
  const errors = [];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errors: ['Analysis output must be a non-null JSON object'] };
  }

  // 1. Validate summary
  if (typeof data.summary !== 'string' || data.summary.trim().length === 0) {
    errors.push('Field "summary" must be a non-empty string');
  }

  // 2. Validate deadlines
  if (!Array.isArray(data.deadlines)) {
    errors.push('Field "deadlines" must be an array');
  } else {
    for (let i = 0; i < data.deadlines.length; i++) {
      const item = data.deadlines[i];
      if (!item || typeof item !== 'object' || typeof item.date !== 'string' || typeof item.description !== 'string') {
        errors.push(`Deadlines item at index ${i} must have "date" and "description" strings`);
      }
    }
  }

  // 3. Validate eligibility
  if (!Array.isArray(data.eligibility)) {
    errors.push('Field "eligibility" must be an array of strings');
  } else {
    for (let i = 0; i < data.eligibility.length; i++) {
      if (typeof data.eligibility[i] !== 'string') {
        errors.push(`Eligibility item at index ${i} must be a string`);
      }
    }
  }

  // 4. Validate checklist
  if (!Array.isArray(data.checklist)) {
    errors.push('Field "checklist" must be an array of strings');
  } else {
    for (let i = 0; i < data.checklist.length; i++) {
      if (typeof data.checklist[i] !== 'string') {
        errors.push(`Checklist item at index ${i} must be a string`);
      }
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  // Return clean normalized object
  return {
    valid: true,
    data: {
      summary: data.summary.trim(),
      deadlines: data.deadlines.map(d => ({
        date: String(d.date || 'Unspecified date').trim(),
        description: String(d.description || '').trim()
      })),
      eligibility: data.eligibility.map(e => String(e).trim()).filter(Boolean),
      checklist: data.checklist.map(c => String(c).trim()).filter(Boolean)
    }
  };
}
