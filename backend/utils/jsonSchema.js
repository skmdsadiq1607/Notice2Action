/**
 * JSON Schema definition and validator for Notice2Action analysis output.
 * 
 * Expected shape:
 * {
 *   "summary": string (3-5 sentences, plain language),
 *   "importantToRemember": Array<string> (critical things to remember, warnings, key takeaways),
 *   "deadlines": Array<{ "date": string, "description": string }>,
 *   "eligibility": Array<string>,
 *   "checklist": Array<string>
 * }
 */

export const analysisJsonStructure = {
  summary: "string (3-5 plain-language sentences simplifying the document/notice)",
  importantToRemember: [
    "string (critical warnings, essential caveats, key takeaways, or things not to forget)"
  ],
  deadlines: [
    {
      date: "string (e.g. 'October 15, 2024' or 'Within 30 days of receipt')",
      description: "string (what action or consequence is tied to this date)"
    }
  ],
  eligibility: ["string (conditions, qualifications, affected groups, or requirements)"],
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

  // 2. Validate importantToRemember / keyTakeaways (support both key names gracefully)
  let importantList = [];
  if (Array.isArray(data.importantToRemember)) {
    importantList = data.importantToRemember;
  } else if (Array.isArray(data.keyTakeaways)) {
    importantList = data.keyTakeaways;
  } else if (Array.isArray(data.importantThingsToRemember)) {
    importantList = data.importantThingsToRemember;
  }

  // 3. Validate deadlines
  if (!Array.isArray(data.deadlines)) {
    data.deadlines = [];
  }

  // 4. Validate eligibility
  if (!Array.isArray(data.eligibility)) {
    data.eligibility = [];
  }

  // 5. Validate checklist
  if (!Array.isArray(data.checklist)) {
    data.checklist = [];
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  // Normalize object
  return {
    valid: true,
    data: {
      summary: data.summary.trim(),
      importantToRemember: importantList
        .map(item => String(item).trim())
        .filter(Boolean),
      deadlines: data.deadlines.map(d => ({
        date: String(d.date || 'Unspecified date').trim(),
        description: String(d.description || '').trim()
      })),
      eligibility: data.eligibility.map(e => String(e).trim()).filter(Boolean),
      checklist: data.checklist.map(c => String(c).trim()).filter(Boolean)
    }
  };
}
