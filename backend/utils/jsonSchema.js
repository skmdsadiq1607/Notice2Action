/**
 * JSON Schema definition and robust normalizer for Notice2Action analysis output.
 */

export const analysisJsonStructure = {
  summary: "string (3-5 plain-language sentences simplifying the document/notice)",
  importantToRemember: [
    "string (critical warnings, essential caveats, key takeaways, or things not to forget)"
  ],
  deadlines: [
    {
      date: "string (e.g. 'September 14, 2026' or 'Within 30 days of receipt')",
      description: "string (what action or consequence is tied to this date)"
    }
  ],
  eligibility: ["string (conditions, qualifications, affected groups, or requirements)"],
  checklist: ["string (concrete, ordered action step the recipient must take)"]
};

/**
 * Validates, sanitizes, and normalizes the parsed JSON object from the LLM.
 * @param {any} data - The parsed JSON object to validate.
 * @returns {{ valid: boolean, data?: object, errors?: string[] }}
 */
export function validateAnalysisResult(data) {
  const errors = [];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errors: ['Analysis output must be a non-null JSON object'] };
  }

  // 1. Validate summary
  let summary = '';
  if (typeof data.summary === 'string' && data.summary.trim().length > 0) {
    summary = data.summary.trim();
  } else if (typeof data.overview === 'string') {
    summary = data.overview.trim();
  } else if (typeof data.description === 'string') {
    summary = data.description.trim();
  } else {
    errors.push('Field "summary" must be a non-empty string');
  }

  // 2. Validate importantToRemember
  let rawImportant = [];
  if (Array.isArray(data.importantToRemember)) rawImportant = data.importantToRemember;
  else if (Array.isArray(data.keyTakeaways)) rawImportant = data.keyTakeaways;
  else if (Array.isArray(data.importantThingsToRemember)) rawImportant = data.importantThingsToRemember;
  else if (Array.isArray(data.takeaways)) rawImportant = data.takeaways;

  const importantToRemember = rawImportant
    .map(item => {
      if (typeof item === 'object' && item !== null) {
        return item.text || item.point || item.warning || item.takeaway || item.description || JSON.stringify(item);
      }
      return String(item || '').trim();
    })
    .filter(str => str && !str.startsWith('deadlines:') && !str.includes('[object Object]'));

  // 3. Validate deadlines
  let rawDeadlines = [];
  if (Array.isArray(data.deadlines)) rawDeadlines = data.deadlines;
  else if (Array.isArray(data.dates)) rawDeadlines = data.dates;
  else if (Array.isArray(data.keyDates)) rawDeadlines = data.keyDates;

  const deadlines = rawDeadlines.map(d => {
    if (typeof d === 'string') {
      const parts = d.split(/[:-]/);
      if (parts.length > 1) {
        return { date: parts[0].trim(), description: parts.slice(1).join(':').trim() };
      }
      return { date: 'Key Timeline', description: d.trim() };
    }
    if (typeof d === 'object' && d !== null) {
      const dateVal = d.date || d.deadline || d.due_date || d.when || d.cutoff || d.time || 'Key Date';
      const descVal = d.description || d.action || d.details || d.consequence || d.summary || '';
      return {
        date: String(dateVal).trim(),
        description: String(descVal).trim()
      };
    }
    return { date: 'Key Date', description: String(d).trim() };
  }).filter(d => d.description || d.date !== 'Key Date');

  // 4. Validate eligibility
  let rawEligibility = [];
  if (Array.isArray(data.eligibility)) rawEligibility = data.eligibility;
  else if (Array.isArray(data.rights)) rawEligibility = data.rights;
  else if (Array.isArray(data.conditions)) rawEligibility = data.conditions;

  const eligibility = rawEligibility.map(e => {
    if (typeof e === 'object' && e !== null) {
      return e.rule || e.condition || e.text || e.description || JSON.stringify(e);
    }
    return String(e || '').trim();
  }).filter(Boolean);

  // 5. Validate checklist
  let rawChecklist = [];
  if (Array.isArray(data.checklist)) rawChecklist = data.checklist;
  else if (Array.isArray(data.actionChecklist)) rawChecklist = data.actionChecklist;
  else if (Array.isArray(data.actions)) rawChecklist = data.actions;
  else if (Array.isArray(data.steps)) rawChecklist = data.steps;

  const checklist = rawChecklist.map(c => {
    if (typeof c === 'object' && c !== null) {
      return c.task || c.action || c.step || c.description || JSON.stringify(c);
    }
    return String(c || '').trim();
  }).filter(Boolean);

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      summary,
      importantToRemember,
      deadlines,
      eligibility,
      checklist
    }
  };
}
