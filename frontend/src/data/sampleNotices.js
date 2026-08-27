/**
 * Sample Notice Data & Pre-baked Mock Analysis Results
 * Used for zero-latency, zero-network demoing in front of judges.
 */

export const sampleNotices = [
  {
    id: "tax-audit-cp2000",
    name: "IRS Tax Discrepancy (Notice CP2000)",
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

Failure to respond by October 15, 2024 will result in the issuance of a Statutory Notice of Deficiency (90-Day Letter), after which additional penalties and interest will accrue.`,
    analysis: {
      summary: "The IRS found a $14,500 discrepancy between your 2023 tax return and non-employee compensation reported by Apex Tech Solutions LLC. They are proposing a total additional assessment of $4,036.50, which includes back taxes, an accuracy-related penalty, and interest. You have until October 15, 2024 to either sign and pay the amount in full or submit documentation disputing the assessment before formal deficiency proceedings begin.",
      deadlines: [
        {
          date: "October 15, 2024",
          description: "Sign and submit payment in full OR mail written dispute documentation with signed Form 5564."
        },
        {
          date: "November 1, 2024",
          description: "Deadline to establish an online monthly installment payment agreement if unable to pay immediately."
        },
        {
          date: "Within 30 Days of Final Determination",
          description: "Request an administrative conference with the IRS Independent Office of Appeals if dispute is rejected."
        }
      ],
      eligibility: [
        "Eligible for penalty abatement if you can show reasonable cause and absence of willful neglect.",
        "Eligible for an IRS Installment Agreement (monthly payment plan) if your total balance is under $50,000.",
        "Eligible for Tax Court review if a formal Notice of Deficiency is issued following an unresolved dispute."
      ],
      checklist: [
        "Compare your 2023 tax return (Form 1040) against the 1099-NEC from Apex Tech Solutions LLC.",
        "Gather deductible business receipts, expense logs, or corrected tax forms to reduce the proposed amount.",
        "Complete and sign Form 5564 indicating whether you agree, partially agree, or disagree.",
        "Mail response documentation via USPS Certified Mail with Return Receipt before October 15, 2024.",
        "If you agree with the assessment, make payment via IRS Direct Pay or set up a payment plan online."
      ]
    }
  },
  {
    id: "lease-cure-quit",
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
Legal proceedings for unlawful detainer (eviction) will be instituted against you in County Circuit Court to recover possession of the premises, statutory damages, forfeiture of the lease agreement, and attorney's fees.

Served on: October 1, 2024
By: Apex Property Management LLC / Agent for Owner`,
    analysis: {
      summary: "Your landlord has issued a 3-Day legal notice citing two lease violations: maintaining an unauthorized pet without a registration deposit and $248.50 in overdue utility charges. You have until October 4, 2024 at 5:00 PM to cure both violations by registering the pet and paying the balance, or vacate the premises. Failure to act within this 3-day window will cause the landlord to initiate an eviction lawsuit in court.",
      deadlines: [
        {
          date: "October 4, 2024 at 5:00 PM",
          description: "Strict 3-day deadline to resolve both lease violations or surrender possession of the unit."
        }
      ],
      eligibility: [
        "Eligible to keep the pet on premises upon submitting an official pet application and paying the $300 deposit.",
        "Eligible for tenant legal protection and court mediation before any formal writ of eviction can be executed."
      ],
      checklist: [
        "Log into the tenant portal and pay the $248.50 past-due utility balance using certified funds or a cashier's check.",
        "Submit the official pet registration form with the $300 deposit OR rehome the pet off the property.",
        "Request and save written receipt confirmation from property management verifying the breaches are cured.",
        "Send written notice to property management before October 4, 2024 at 5:00 PM confirming compliance.",
        "Consult local legal aid or tenant advocacy groups if you dispute the violation claims."
      ]
    }
  }
];
