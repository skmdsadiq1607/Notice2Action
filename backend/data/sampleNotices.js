/**
 * Hardcoded realistic sample notices for instant demo fallback and judging reliability.
 * Contains realistic notice text and pre-computed structured analysis.
 */

export const sampleNotices = [
  {
    id: "irs-cp2000",
    title: "IRS Notice CP2000 — Proposed Changes to 2023 Tax Return",
    category: "Tax",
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

Failure to respond by October 15, 2024 will result in the issuance of a Statutory Notice of Deficiency (90-Day Letter), after which additional penalties and interest will accrue and your case can only be contested in the U.S. Tax Court.`,
    analysis: {
      summary: "The IRS has flagged an income mismatch on your 2023 tax return showing $14,500 in unreported freelance earnings (1099-NEC). They are proposing that you owe an additional $4,036.50, which includes the back taxes, an accuracy penalty, and accrued interest. You must either agree and pay or formally dispute the changes with supporting documentation by the mid-October deadline to avoid formal deficiency proceedings.",
      deadlines: [
        {
          date: "October 15, 2024",
          description: "Deadline to either sign and pay the proposed balance ($4,036.50) or submit written dispute documentation with Form 5564."
        },
        {
          date: "November 1, 2024",
          description: "Cut-off date to request an online installment payment plan if you cannot pay the full balance immediately."
        },
        {
          date: "Within 30 days of Final Determination",
          description: "Window to request an administrative conference with the IRS Independent Office of Appeals if the dispute is unresolved."
        }
      ],
      eligibility: [
        "Eligible for penalty abatement if you can demonstrate reasonable cause and absence of willful neglect.",
        "Eligible for an IRS Installment Agreement (monthly payment plan) if your total balance is under $50,000.",
        "Eligible for U.S. Tax Court review only after a formal Statutory Notice of Deficiency is issued."
      ],
      checklist: [
        "Compare your 2023 Form 1040 against the 1099-NEC from Apex Tech Solutions LLC to verify the $14,500 discrepancy.",
        "Gather supporting receipts, invoices, or business expense records to offset the proposed freelance income if applicable.",
        "Sign Form 5564 indicating whether you consent to the adjustment or partially/fully disagree.",
        "Mail your response letter and documentation via USPS Certified Mail (with return receipt) before October 15, 2024.",
        "If you agree with the debt, submit payment via IRS Direct Pay or set up a payment plan online before November 1, 2024."
      ]
    }
  },
  {
    id: "lease-cure-quit",
    title: "Landlord Notice — 3-Day Notice to Cure Breach of Lease or Quit",
    category: "Housing / Legal",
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
Legal proceedings for unlawful detainer (eviction) will be instituted against you in County Circuit Court to recover possession of the premises, statutory damages, forfeiture of the lease agreement, and attorney's fees.

Served on: October 1, 2024
By: Apex Property Management LLC / Agent for Owner`,
    analysis: {
      summary: "Your landlord has issued a strict 3-Day legal notice stating that you have violated your lease by keeping an unregistered dog and having $248.50 in overdue utility fees. You have until October 4, 2024 at 5:00 PM to fix both violations or surrender the apartment. If neither action is taken, the landlord will begin formal eviction proceedings in court for damages and legal fees.",
      deadlines: [
        {
          date: "October 4, 2024 at 5:00 PM",
          description: "Hard deadline (3 business days) to either cure the pet and utility violations or completely vacate the apartment."
        }
      ],
      eligibility: [
        "Eligible to keep the pet on premises if you submit a formal pet application and pay the $300 registration deposit.",
        "Eligible for protection under local tenant assistance and mediation programs prior to the filing of an unlawful detainer lawsuit."
      ],
      checklist: [
        "Log into the tenant portal and pay the $248.50 outstanding utility balance using certified funds or a cashier's check.",
        "Choose to either submit the official pet registration form with the $300 fee or safely rehome the pet outside the unit.",
        "Obtain and preserve written receipts/confirmation of payment and pet registration from property management.",
        "Notify property management in writing before October 4, 2024 at 5:00 PM confirming all items have been cured.",
        "If you dispute the allegations, contact a local tenant rights organization or legal aid attorney immediately."
      ]
    }
  },
  {
    id: "insurance-prior-auth",
    title: "Health Plan — Adverse Benefit Determination (Prior Auth Denial)",
    category: "Healthcare / Insurance",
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
Our clinical review criteria require documented completion of at least 6 consecutive weeks of conservative management (such as structured physical therapy, chiropractic treatment, or prescription anti-inflammatory medication) within the prior 6 months, unless 'red flag' neurological symptoms (such as acute progressive motor weakness or bowel/bladder dysfunction) are clinically established. The clinical notes submitted do not show completion of the 6-week conservative therapy requirement.

YOUR APPEAL RIGHTS:
1. Standard Internal Appeal:
   You or your authorized representative have the right to file a formal internal appeal within 180 calendar days of receiving this notice (Deadline: February 10, 2025). We will issue a decision within 30 calendar days.

2. Expedited (Urgent) Appeal:
   If your treating physician certifies that waiting for a standard 30-day review could seriously jeopardize your life, health, or ability to regain maximum function, you may request an Expedited Appeal. Decisions for urgent appeals are rendered within 72 hours.

3. External Independent Medical Review:
   If our internal appeal upholds the denial, you are eligible to request an External Review through the Illinois Department of Insurance within 4 months of the final adverse determination.

To file your appeal, complete the enclosed Member Appeal Request Form, attach additional clinical treatment notes or physical therapy attendance records from your provider, and fax to 1-800-555-0199 or submit online at myhorizonhealth.com/appeals.`,
    analysis: {
      summary: "Your health insurance plan has denied coverage for your lumbar MRI requested by Dr. Marcus Vance, citing that clinical guidelines require 6 weeks of documented physical therapy or conservative treatment before an MRI is approved. You have the right to challenge this decision through an internal appeal within 180 days, or request an expedited 72-hour review if your doctor certifies your condition is urgent. If the internal appeal is rejected, you can request an independent external state review.",
      deadlines: [
        {
          date: "February 10, 2025 (180 calendar days)",
          description: "Final deadline to submit a Standard Internal Appeal with additional medical records."
        },
        {
          date: "72 Hours from Request",
          description: "Response window for an Expedited (Urgent) Appeal if your doctor certifies imminent health risk."
        },
        {
          date: "Within 4 months of Final Denial",
          description: "Window to request an External Independent Review via the Department of Insurance if internal appeal is upheld."
        }
      ],
      eligibility: [
        "Eligible for coverage approval if your doctor supplies records demonstrating 6 weeks of conservative therapy or severe neurological 'red flag' symptoms.",
        "Eligible for expedited 72-hour review if a standard 30-day delay would severely jeopardize your health.",
        "Eligible for state external review at no cost if all internal appeals are exhausted."
      ],
      checklist: [
        "Contact Dr. Marcus Vance's office and notify them of the prior authorization denial (Reference # PA-2024-883921).",
        "Ask Dr. Vance to write a detailed Letter of Medical Necessity outlining why conservative therapy is either completed or medically contraindicated.",
        "Request Dr. Vance to file an expedited peer-to-peer clinical discussion with the medical director if your condition is urgent.",
        "Complete the Member Appeal Request Form and attach your physical therapy logs and doctor's notes.",
        "Submit the appeal packet via fax (1-800-555-0199) or the online member portal before February 10, 2025.",
        "Log confirmation number and date submitted for your records."
      ]
    }
  }
];
