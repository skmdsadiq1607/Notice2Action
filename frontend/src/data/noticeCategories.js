/**
 * Notice Categories and Templates Catalog
 * Provides realistic notice templates across 6 major everyday domains.
 */

export const noticeCategories = [
  {
    id: "tax",
    title: "Tax & Financial Notices",
    badge: "IRS & State Revenue",
    description: "IRS CP2000 discrepancy notices, 1099/W2 adjustments, state tax liens, audit assessments, and penalty warning letters.",
    urgencyLevel: "High (30-Day Deficiencies)",
    commonTriggers: ["Mismatched 1099 freelance earnings", "Unfiled tax return estimates", "Underpayment penalties"],
    sampleTemplate: {
      id: "irs-cp2000-tmpl",
      name: "IRS CP2000 Underreported Income Notice",
      tag: "Tax / IRS",
      subtitle: "Proposed $4,036 assessment due to unreported 1099-NEC income",
      rawText: `DEPARTMENT OF THE TREASURY
INTERNAL REVENUE SERVICE
PHILADELPHIA, PA 19255-0010

Notice: CP2000
Tax Year: 2023
Notice Date: September 12, 2024
Social Security Number: XXX-XX-4892
Contact Phone: 1-800-829-8374

PROPOSED CHANGES TO YOUR 2023 FORM 1040

We received information from third parties (such as your employers or financial institutions) that does not match the information reported on your 2023 federal income tax return.

SUMMARY OF PROPOSED ASSESSMENT:
- Unreported 1099-NEC Nonemployee Compensation from Apex Tech Solutions LLC: $14,500.00
- Additional Tax Due: $3,210.00
- Substantial Understatement Penalty (IRC Sec. 6662(a)): $642.00
- Interest Calculated to October 15, 2024: $184.50
- TOTAL AMOUNT DUE: $4,036.50

IMPORTANT DEADLINES & ACTIONS REQUIRED:
1. If you AGREE with the proposed changes:
   Sign and return the enclosed Response Form with your payment in full by October 15, 2024. Alternatively, you may establish an online installment agreement by visiting IRS.gov/payments before November 1, 2024.

2. If you DISAGREE with some or all of the changes:
   You must submit written documentation explaining your dispute (such as corrected 1099 forms, business expense deductions on Schedule C, or bank statements) postmarked no later than October 15, 2024. Include the signed Form 5564 (Notice Response).

3. Right to Appeals:
   If we cannot resolve the discrepancy, you have the right to request a conference with the IRS Independent Office of Appeals within 30 days of our final determination letter.

Failure to respond by October 15, 2024 will result in the issuance of a Statutory Notice of Deficiency (90-Day Letter).`,
      analysis: {
        summary: "The IRS found a $14,500 discrepancy between your 2023 tax return and freelance earnings reported by Apex Tech Solutions LLC. They propose an additional assessment of $4,036.50 including taxes, accuracy penalty, and interest. You must either pay or formally dispute with documentation by October 15, 2024 to avoid statutory deficiency proceedings.",
        deadlines: [
          { date: "October 15, 2024", description: "Deadline to submit full payment or written dispute documents with Form 5564." },
          { date: "November 1, 2024", description: "Cutoff to set up an online monthly installment plan if unable to pay in full." },
          { date: "Within 30 Days of Final Decision", description: "Request an administrative appeal with the IRS Office of Appeals." }
        ],
        eligibility: [
          "Eligible for penalty abatement if reasonable cause and lack of willful neglect are demonstrated.",
          "Eligible for online installment agreements if debt is under $50,000.",
          "Eligible for U.S. Tax Court dispute only after formal statutory deficiency notice."
        ],
        checklist: [
          "Cross-reference your 2023 Form 1040 against the 1099-NEC from Apex Tech Solutions LLC.",
          "Gather Schedule C expense receipts and bank invoices to offset freelance income.",
          "Sign Form 5564 indicating agreement or dispute status.",
          "Send response packet via USPS Certified Mail with tracking before October 15, 2024.",
          "If paying, use IRS Direct Pay or set up a payment plan online before November 1, 2024."
        ]
      }
    }
  },
  {
    id: "housing",
    title: "Housing & Tenant Notices",
    badge: "Landlord & Property Mgmt",
    description: "3-day notices to cure or quit, notice of rent increase, lease violation citations, security deposit accounting, and entry notifications.",
    urgencyLevel: "Critical (3 to 14 Days)",
    commonTriggers: ["Unauthorized pets / occupants", "Late utility or parking charges", "Noise or property alterations"],
    sampleTemplate: {
      id: "lease-cure-quit-tmpl",
      name: "3-Day Notice to Cure or Quit (Lease Breach)",
      tag: "Housing / Legal",
      subtitle: "Landlord warning regarding unauthorized pet and $248.50 late utility fees",
      rawText: `NOTICE TO CURE COVENANT OR QUIT
To: Jane Doe and all occupants in possession
Premises: 742 Evergreen Terrace, Unit 4B, Springfield, IL 62704

PLEASE TAKE NOTICE that under the terms of your Residential Lease Agreement dated June 1, 2023:
You are currently in material breach of Section 14 (Unauthorized Pets & Nuisance Policy) and Section 8 (Payment of Late Utilities).

SPECIFIC BREACHES:
1. Harboring an unauthorized dog exceeding 25 lbs on the premises without written consent or payment of the $300 pet registration deposit.
2. Unpaid sub-metered water and trash utility charges for the months of July and August 2024 totaling $248.50.

WITHIN THREE (3) DAYS after service of this notice upon you, excluding Saturdays, Sundays, and legal judicial holidays:
You are required to either:
A. CURE THE AFOREMENTIONED BREACHES by:
   (i) Removing the unauthorized pet from the premises OR submitting a formal pet application with the $300 deposit to property management, AND
   (ii) Paying the delinquent utility balance of $248.50 via the online tenant portal (certified funds or cashier's check only).
OR
B. VACATE AND SURRENDER possession of the premises to the undersigned landlord.

IF YOU FAIL TO COMPLY OR VACATE WITHIN THREE (3) DAYS (Deadline: October 4, 2024, at 5:00 PM):
Legal proceedings for unlawful detainer (eviction) will be instituted against you in County Circuit Court.`,
      analysis: {
        summary: "Your landlord issued a strict 3-Day notice claiming two lease violations: an unauthorized dog without a registration fee and $248.50 in overdue utility charges. You have until October 4, 2024 at 5:00 PM to cure both breaches or surrender the apartment. If you do not resolve both items, the landlord will initiate an unlawful detainer (eviction) lawsuit in court.",
        deadlines: [
          { date: "October 4, 2024 at 5:00 PM", description: "Strict 3-day deadline to cure both violations or vacate premises." }
        ],
        eligibility: [
          "Eligible to keep the pet on premises by submitting an official pet application and $300 deposit.",
          "Eligible for tenant mediation and defense rights prior to any court writ of possession."
        ],
        checklist: [
          "Pay the $248.50 past-due utility balance via tenant portal using certified funds.",
          "Submit pet application with the $300 deposit OR arrange pet relocation off-site.",
          "Obtain written receipt confirmation from property management verifying cured status.",
          "Notify management in writing before October 4, 2024 at 5:00 PM confirming compliance.",
          "Contact local legal aid or tenant advocacy center if you contest the claims."
        ]
      }
    }
  },
  {
    id: "health",
    title: "Healthcare & Insurance",
    badge: "Health Plan & Benefits",
    description: "Adverse benefit determinations, prior-authorization denials, out-of-network surprise balance bills, and claim appeal window notifications.",
    urgencyLevel: "Moderate to Urgent (72h to 180 Days)",
    commonTriggers: ["MRI / Surgery prior authorization denial", "Step therapy / conservative treatment prerequisite", "Out-of-network emergency billing"],
    sampleTemplate: {
      id: "insurance-prior-auth-tmpl",
      name: "Health Plan MRI Prior Authorization Denial",
      tag: "Healthcare / Insurance",
      subtitle: "Lumbar MRI denied for lack of conservative therapy notes; 180-day appeal window",
      rawText: `HORIZON HEALTHCARE ALLIANCE
Member Appeals & Grievance Department
PO Box 89104, Chicago, IL 60690

Date of Notice: August 14, 2024
Member ID: HHA-9948201
Claim / Reference #: PA-2024-883921
Attending Physician: Dr. Marcus Vance, MD (Orthopedic Surgery)

NOTICE OF ADVERSE BENEFIT DETERMINATION (PRE-SERVICE)

Dear Member,
We have reviewed the request submitted on August 2, 2024 by Dr. Marcus Vance for prior authorization of:
Requested Service: Lumbar Spine Magnetic Resonance Imaging (MRI) without contrast (CPT 72148)
Determination: DENIED (Not Medically Necessary under Clinical Coverage Guideline RAD-042)

REASON FOR DENIAL:
Our clinical review criteria require documented completion of at least 6 consecutive weeks of conservative management (such as structured physical therapy, chiropractic treatment, or prescription anti-inflammatory medication) within the prior 6 months.

YOUR APPEAL RIGHTS:
1. Standard Internal Appeal:
   File a formal internal appeal within 180 calendar days of receiving this notice (Deadline: February 10, 2025). Decision within 30 days.
2. Expedited (Urgent) Appeal:
   If your doctor certifies waiting 30 days could seriously jeopardize your health, request an Expedited Appeal (decision within 72 hours).
3. External Independent Review:
   If internal appeal is upheld, request External Review through the Department of Insurance within 4 months.`,
      analysis: {
        summary: "Horizon Healthcare Alliance denied your lumbar MRI request, citing missing records for 6 weeks of prerequisite conservative physical therapy. You have 180 days (until February 10, 2025) to file a standard internal appeal with additional medical notes, or your physician can file a 72-hour expedited appeal if your condition is urgent. If rejected, you can request an independent state review.",
        deadlines: [
          { date: "February 10, 2025 (180 Days)", description: "Deadline to submit formal Standard Internal Appeal packet." },
          { date: "72 Hours from Request", description: "Response timeframe for Expedited Urgent Appeal certified by physician." },
          { date: "Within 4 Months of Final Denial", description: "Window to request State Department of Insurance External Review." }
        ],
        eligibility: [
          "Eligible for coverage approval if physician provides clinical notes of 6 weeks physical therapy or acute red-flag symptoms.",
          "Eligible for 72-hour expedited review if delays jeopardize functional recovery.",
          "Eligible for free state external review if internal appeals are exhausted."
        ],
        checklist: [
          "Contact Dr. Marcus Vance's office and share denial reference # PA-2024-883921.",
          "Request a Letter of Medical Necessity explaining why conservative therapy is satisfied or contraindicated.",
          "Have your physician request an urgent peer-to-peer review with the plan's medical director.",
          "Complete Member Appeal Request Form with physical therapy attendance logs.",
          "Submit appeal via fax (1-800-555-0199) or member portal before February 10, 2025."
        ]
      }
    }
  },
  {
    id: "utility",
    title: "Utilities & Municipal Warnings",
    badge: "Power, Water & City Citations",
    description: "Final shutoff disconnect notices, municipal code violation citations, water conservation penalties, and deferred payment arrangements.",
    urgencyLevel: "High (5 to 10 Days)",
    commonTriggers: ["Overdue seasonal heating/cooling bills", "Backflow prevention testing reminders", "Sidewalk / vegetation municipal citations"],
    sampleTemplate: {
      id: "utility-shutoff-tmpl",
      name: "City Municipal Utility Disconnect Notice",
      tag: "Utilities",
      subtitle: "Past-due balance of $312.40 with disconnection scheduled within 10 days",
      rawText: `METROPOLITAN WATER & POWER COMMISSION
Customer Billing Operations
400 Civic Center Plaza, Room 102
Account #: 4920-8812-001
Service Address: 1240 Pine Crest Ave

URGENT: FINAL NOTICE OF SERVICE DISCONNECTION
Date: October 10, 2024

Our records indicate your account has a past-due delinquent balance of $312.40 for utility services provided between July and September 2024.

DISCONNECTION NOTICE:
Unless payment in full is received, or a formal Deferred Payment Arrangement is executed, your electric and water service will be DISCONNECTED on October 22, 2024 at 8:00 AM. A disconnection and reconnection fee of $75.00 will be added to your account upon shutoff.

CUSTOMER ASSISTANCE & RELIEF OPTIONS:
1. Low-Income Home Energy Assistance Program (LIHEAP): If you meet income criteria, you may qualify for state utility grant assistance.
2. Medical Necessity Exemption: If someone residing at the premises requires life-sustaining electrical equipment, submit a Physician Certification of Medical Need within 5 business days to pause shutoff for 30 days.
3. 6-Month Payment Plan: Eligible customers may split the overdue balance into 6 monthly installments by calling customer service before October 20, 2024.`,
      analysis: {
        summary: "Metropolitan Water & Power has issued a final disconnection notice for an overdue balance of $312.40. Services will be shut off on October 22, 2024 at 8:00 AM with an additional $75 fee unless paid in full or arranged into a payment plan. You can avoid shutoff by enrolling in a 6-month installment plan, applying for LIHEAP assistance, or submitting a medical necessity certification.",
        deadlines: [
          { date: "October 20, 2024", description: "Deadline to call customer service and enroll in a 6-month deferred payment plan." },
          { date: "October 22, 2024 at 8:00 AM", description: "Scheduled utility service disconnection date." },
          { date: "Within 5 Business Days", description: "Submit Physician Certification if a resident uses life-sustaining medical equipment." }
        ],
        eligibility: [
          "Eligible for LIHEAP state utility grant assistance if meeting household income thresholds.",
          "Eligible for a 30-day medical shutoff hold with certified doctor's notice.",
          "Eligible for 6-month installment plan without penalty before disconnection date."
        ],
        checklist: [
          "Review past-due billing statement for account # 4920-8812-001.",
          "Call customer service at 1-800-555-UTIL before October 20 to set up 6-month plan.",
          "If qualifying for low-income assistance, apply for emergency LIHEAP funding.",
          "If medical conditions apply, have physician fax Medical Certification to operations.",
          "Retain payment confirmation receipt to prevent accidental crew dispatch."
        ]
      }
    }
  }
];
