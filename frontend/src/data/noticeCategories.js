/**
 * Notice Categories and Templates Catalog
 * Covers all types of documents: School Circulars, Office Faxes, Tax notices, Housing warnings, Medical bills, and Utility citations.
 */

export const noticeCategories = [
  {
    id: "education",
    title: "School Circulars & Academic Notices",
    badge: "K-12 & University",
    description: "School fee circulars, permission slips, examination schedules, capstone project deadlines, bus transport notices, and disciplinary letters.",
    urgencyLevel: "Academic Cutoffs (5 to 30 Days)",
    commonTriggers: ["Fee submission cutoffs", "Parent consent & medical forms", "GPA eligibility and attendance rules"],
    sampleTemplate: {
      id: "school-circular-spring",
      name: "High School Senior Capstone Circular",
      tag: "School / Education",
      subtitle: "Parental consent, mandatory medical clearance, and fee submission cutoff",
      rawText: `OAKRIDGE COMPREHENSIVE HIGH SCHOOL
Office of Academic Affairs & Student Services
CIRCULAR NO: OHS-2024/TERM2-09
DATE: October 14, 2024
TO: Parents, Guardians, and Class of 2025 Graduating Seniors
SUBJECT: Spring Semester Science Expedition, Capstone Registration & Activity Fee

Dear Parents and Guardians,
Please review the following vital deadlines and prerequisites regarding the upcoming Mandatory Senior Capstone Project and the STEM Field Immersion Trip:
1. Activity Fee of $165.00 due by November 15, 2024 (Fee waiver applications due Nov 5).
2. Emergency Medical Authorization form signed by physician due by November 22, 2024 at 3:00 PM.
3. Minimum cumulative GPA of 2.50 required with zero unexcused absences in Q2.
4. Mandatory Parent Briefing in auditorium on November 10, 2024 at 6:30 PM (or virtual quiz by Nov 12).`,
      analysis: {
        summary: "Oakridge High School has issued a circular for Class of 2025 seniors regarding the Spring STEM Expedition. Requirements include paying the $165 fee or filing for a waiver by Nov 5, submitting signed medical forms by Nov 22, maintaining a 2.5 GPA, and attending a mandatory parent orientation.",
        deadlines: [
          { date: "November 5, 2024", description: "Deadline to file Free/Reduced Lunch Activity Fee Waiver Form." },
          { date: "November 10, 2024 at 6:30 PM", description: "Mandatory Parent-Teacher Safety Orientation." },
          { date: "November 15, 2024", description: "Final date to submit the $165 activity fee payment." },
          { date: "November 22, 2024 at 3:00 PM", description: "Strict deadline to submit signed Emergency Medical Authorization forms." }
        ],
        eligibility: [
          "Open to all Class of 2025 seniors maintaining a 2.50+ cumulative GPA.",
          "Eligible for 100% fee waiver if enrolled in Federal Free/Reduced Lunch.",
          "Must have zero unexcused absences during Quarter 2."
        ],
        checklist: [
          "Check student GPA and attendance record to confirm eligibility.",
          "Submit Fee Waiver Form before Nov 5 or pay $165 before Nov 15.",
          "Attend the safety briefing on Nov 10 at 6:30 PM.",
          "Get Emergency Medical Authorization signed by a physician.",
          "Turn in the completed packet to Student Services before Nov 22 at 3:00 PM."
        ]
      }
    }
  },
  {
    id: "workplace",
    title: "Workplace, Fax & Business Memos",
    badge: "Corporate & Policy",
    description: "Office compliance faxes, HR benefit deadlines, remote work security audits, contract termination memos, and vendor requirements.",
    urgencyLevel: "Operational (5 to 15 Days)",
    commonTriggers: ["Hardware security token enrollment", "Benefits open enrollment cutoffs", "Policy acknowledgment signatures"],
    sampleTemplate: {
      id: "office-fax-memo",
      name: "Urgent Security Audit & Policy Compliance Fax",
      tag: "Workplace / Memo",
      subtitle: "Mandatory security audit, remote access certification, and device registration",
      rawText: `TRANSMISSION VIA SECURE TELEFAX
TO: All Remote, Hybrid, and On-Site Personnel
FROM: Corporate Information Security & Compliance Division
DATE: November 1, 2024
URGENT MEMORANDUM: MANDATORY ANNUAL SECURITY AUDIT & DEVICE RE-ENROLLMENT
1. Register approved hardware security key before November 18, 2024 at 5:00 PM EST (legacy SMS 2FA disabled Nov 19).
2. Run endpoint device encryption scanner before November 25, 2024.
3. Subsidized hardware request tickets due before November 10, 2024.
4. Sign digital acknowledgment on intranet portal within 5 business days.`,
      analysis: {
        summary: "Corporate Information Security requires all staff to update their security credentials. Employees must register a hardware multi-factor key before Nov 18, 2024 and run a device encryption scan by Nov 25 to avoid losing VPN/email access. Subsidized hardware requests are due Nov 10.",
        deadlines: [
          { date: "Within 5 Business Days", description: "Sign digital acknowledgment on intranet portal." },
          { date: "November 10, 2024", description: "Cutoff to submit subsidized IT equipment ticket." },
          { date: "November 18, 2024 at 5:00 PM EST", description: "Hard cutoff to register hardware token before SMS 2FA is deactivated." },
          { date: "November 25, 2024", description: "Cutoff to run device encryption scanner to maintain VPN access." }
        ],
        eligibility: [
          "Applies to all remote, hybrid, and on-site staff accessing corporate systems.",
          "Eligible for company-funded hardware tokens if requested before Nov 10.",
          "Personal laptops eligible for work only after passing compliance scan."
        ],
        checklist: [
          "Sign the digital acknowledgment on the intranet within 5 days.",
          "Submit hardware requisition ticket before Nov 10 if you need a physical key.",
          "Enroll hardware security token before Nov 18 at 5:00 PM EST.",
          "Run endpoint security scanner on all work devices before Nov 25."
        ]
      }
    }
  },
  {
    id: "tax",
    title: "Tax & Financial Notices",
    badge: "IRS & State Revenue",
    description: "IRS CP2000 discrepancy notices, 1099/W2 adjustments, state tax liens, audit assessments, and penalty warning letters.",
    urgencyLevel: "High (30-Day Deficiencies)",
    commonTriggers: ["Mismatched 1099 freelance earnings", "Unfiled tax return estimates", "Underpayment penalties"],
    sampleTemplate: {
      id: "tax-audit-cp2000-tmpl",
      name: "IRS CP2000 Underreported Income Notice",
      tag: "Tax / IRS",
      subtitle: "Proposed $4,036 assessment due to unreported 1099-NEC income",
      rawText: `DEPARTMENT OF THE TREASURY
INTERNAL REVENUE SERVICE
Notice: CP2000
Tax Year: 2023
Notice Date: September 12, 2024
PROPOSED CHANGES TO YOUR 2023 FORM 1040
Unreported 1099-NEC from Apex Tech Solutions LLC: $14,500.00
Total Amount Due with penalty and interest: $4,036.50
Respond with payment or dispute documents before October 15, 2024. Installment plan cutoff: November 1, 2024.`,
      analysis: {
        summary: "The IRS found a $14,500 discrepancy between your 2023 return and freelance income. They propose an additional assessment of $4,036.50. You have until October 15, 2024 to pay or dispute with documentation before formal deficiency proceedings begin.",
        deadlines: [
          { date: "October 15, 2024", description: "Deadline to submit full payment or written dispute documents with Form 5564." },
          { date: "November 1, 2024", description: "Cutoff to establish an online monthly installment plan." }
        ],
        eligibility: [
          "Eligible for penalty abatement with reasonable cause.",
          "Eligible for online installment agreements if debt is under $50,000."
        ],
        checklist: [
          "Cross-reference Form 1040 against 1099-NEC from Apex Tech Solutions.",
          "Gather Schedule C expense receipts and invoices.",
          "Mail response documentation via USPS Certified Mail before Oct 15, 2024."
        ]
      }
    }
  },
  {
    id: "housing",
    title: "Housing & Tenant Notices",
    badge: "Landlord & Lease",
    description: "3-day notices to cure or quit, notice of rent increase, lease violation citations, security deposit accounting, and entry notifications.",
    urgencyLevel: "Critical (3 to 14 Days)",
    commonTriggers: ["Unauthorized pets / occupants", "Late utility or parking charges", "Noise or property alterations"],
    sampleTemplate: {
      id: "lease-cure-quit-tmpl",
      name: "3-Day Notice to Cure or Quit (Lease Breach)",
      tag: "Housing / Legal",
      subtitle: "Landlord warning regarding unauthorized pet and $248.50 late utility fees",
      rawText: `NOTICE TO CURE COVENANT OR QUIT
Premises: 742 Evergreen Terrace, Unit 4B
Breaches: Unauthorized dog exceeding 25 lbs ($300 deposit) and delinquent utility charges of $248.50.
Cure breaches within 3 days (by October 4, 2024 at 5:00 PM) or vacate premises to avoid eviction lawsuit.`,
      analysis: {
        summary: "Your landlord issued a 3-Day notice claiming an unauthorized dog and $248.50 in overdue utility charges. You have until October 4, 2024 at 5:00 PM to cure both violations or surrender the apartment before an eviction lawsuit is filed.",
        deadlines: [
          { date: "October 4, 2024 at 5:00 PM", description: "Strict 3-day deadline to cure both violations or vacate premises." }
        ],
        eligibility: [
          "Eligible to keep pet by submitting registration form and $300 deposit.",
          "Eligible for tenant mediation defense before any court writ."
        ],
        checklist: [
          "Pay $248.50 utility balance via tenant portal using certified funds.",
          "Submit pet application with $300 deposit or rehome pet.",
          "Obtain written receipt from property management verifying cured status."
        ]
      }
    }
  }
];
