/**
 * Sample Notice Data & Pre-baked Mock Analysis Results
 * Used for zero-latency, zero-network demoing in front of judges.
 * Covers: Tax notices, Housing warnings, School circulars, and Office/Business faxes.
 */

export const sampleNotices = [
  {
    id: "school-circular-spring",
    name: "School Circular — High School Senior Capstone & Field Trip",
    tag: "School / Education",
    subtitle: "Parental consent, mandatory medical clearance, and fee submission cutoff",
    rawText: `OAKRIDGE COMPREHENSIVE HIGH SCHOOL
Office of Academic Affairs & Student Services
CIRCULAR NO: OHS-2024/TERM2-09
DATE: October 14, 2024
TO: Parents, Guardians, and Class of 2025 Graduating Seniors
SUBJECT: Spring Semester Science Expedition, Capstone Registration & Activity Fee

Dear Parents and Guardians,

Please review the following vital deadlines and prerequisites regarding the upcoming Mandatory Senior Capstone Project and the Annual STEM Field Immersion Trip to the Pacific Research Observatory:

1. ACTIVITY FEE & SCHOLARSHIP DEADLINE:
   The total activity fee of $165.00 per student is due no later than November 15, 2024. 
   Students eligible for the Federal Free and Reduced Lunch (FRL) Program may submit an Activity Fee Waiver Request Form to the counseling office by November 5, 2024 for 100% fee subsidy.

2. PARENTAL CONSENT & MEDICAL CLEARANCE:
   Every participating senior must submit a signed Emergency Medical Authorization and Dietary Restrictions Form signed by a licensed healthcare provider before November 22, 2024 at 3:00 PM. No student will be allowed to board transportation without completed medical forms.

3. ACADEMIC ELIGIBILITY REQUIREMENTS:
   To maintain eligibility for the expedition, seniors must maintain a minimum cumulative GPA of 2.50 with zero unexcused absences in Quarter 2. Academic progress reports will be frozen on December 1, 2024.

4. MANDATORY PARENT-TEACHER BRIEFING:
   An informational safety orientation will be held in the auditorium on November 10, 2024 at 6:30 PM. At least one parent/guardian must attend or complete the virtual briefing quiz before November 12, 2024.

Failure to submit forms by the cutoffs will result in forfeiture of your student's reserved placement and assignment to an alternative on-campus research paper.

Sincerely,
Dr. Eleanor Vance, Principal`,
    analysis: {
      summary: "Oakridge High School has issued a mandatory circular for Class of 2025 seniors regarding the Spring STEM Expedition and Capstone Project. Key requirements include paying the $165 activity fee (or filing for a fee waiver by early November), submitting doctor-signed medical forms, maintaining a 2.5 GPA with zero unexcused absences, and attending a mandatory parent orientation. Missing these deadlines will forfeit the student's trip spot and require an on-campus makeup project.",
      deadlines: [
        {
          date: "November 5, 2024",
          description: "Cutoff to submit the Activity Fee Waiver Request Form for Free/Reduced Lunch eligible students."
        },
        {
          date: "November 10, 2024 at 6:30 PM",
          description: "Mandatory Parent-Teacher Safety Orientation in the school auditorium (or online quiz by Nov 12)."
        },
        {
          date: "November 15, 2024",
          description: "Final deadline to submit the $165 activity fee payment."
        },
        {
          date: "November 22, 2024 at 3:00 PM",
          description: "Strict deadline to submit signed Emergency Medical Authorization forms."
        },
        {
          date: "December 1, 2024",
          description: "Academic eligibility GPA freeze date (minimum 2.50 cumulative GPA required)."
        }
      ],
      eligibility: [
        "Open to all Class of 2025 graduating seniors maintaining a 2.50+ cumulative GPA.",
        "Eligible for 100% fee waiver subsidy if enrolled in the Federal Free and Reduced Lunch program.",
        "Must have zero unexcused absences during Quarter 2 to participate."
      ],
      checklist: [
        "Check your student's current GPA and attendance record to confirm trip eligibility.",
        "Submit the Activity Fee Waiver Form before Nov 5 if eligible for assistance, or pay $165 before Nov 15.",
        "Attend the safety briefing on Nov 10 at 6:30 PM or complete the virtual quiz before Nov 12.",
        "Schedule an appointment to get the Emergency Medical Authorization signed by a physician.",
        "Turn in the completed medical and consent packet to the student services office before Nov 22 at 3:00 PM."
      ]
    }
  },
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

Failure to respond by October 15, 2024 will result in the issuance of a Statutory Notice of Deficiency (90-Day Letter).`,
    analysis: {
      summary: "The IRS found a $14,500 discrepancy between your 2023 tax return and freelance earnings reported by Apex Tech Solutions LLC. They are proposing a total additional assessment of $4,036.50, which includes back taxes, an accuracy penalty, and accrued interest. You have until October 15, 2024 to either sign and pay the amount in full or submit documentation disputing the assessment before formal deficiency proceedings begin.",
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
Legal proceedings for unlawful detainer (eviction) will be instituted against you in County Circuit Court.`,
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
  },
  {
    id: "office-fax-memo",
    name: "Urgent Workplace Memo & Policy Compliance Fax",
    tag: "Workplace / Memo",
    subtitle: "Mandatory security audit, remote access certification, and device registration",
    rawText: `TRANSMISSION VIA SECURE TELEFAX
TO: All Remote, Hybrid, and On-Site Personnel
FROM: Corporate Information Security & Compliance Division
DATE: November 1, 2024
URGENT MEMORANDUM: MANDATORY ANNUAL SECURITY AUDIT & DEVICE RE-ENROLLMENT

In accordance with SOC2 Type II compliance standards and revised company policy (SEC-2024-B):

1. MANDATORY MULTI-FACTOR HARDWARE TOKEN AUDIT:
   All staff accessing internal customer databases or staging environments must register an approved hardware security key before November 18, 2024 at 5:00 PM EST. Legacy SMS authentication will be disabled permanently on November 19.

2. DEVICE ENCRYPTION COMPLIANCE CERTIFICATION:
   Any personal (BYOD) or company-issued laptop utilized for work must run the automated endpoint security compliance scanner before November 25, 2024. Non-compliant devices will have VPN and corporate email access revoked immediately upon deadline expiration.

3. HARDSHIP & HARDWARE REQUISITION:
   Employees requiring company-subsidized security hardware may file an expedited IT Equipment Request Ticket through the helpdesk before November 10, 2024.

Please sign the digital acknowledgment receipt via the employee intranet portal within 5 business days of receiving this fax transmission.`,
    analysis: {
      summary: "Corporate Information Security has issued a mandatory compliance notice requiring all staff to update their security credentials. Employees must register an approved hardware multi-factor key before November 18, 2024 to avoid losing system access, and run an automated device encryption scan by November 25. Employees needing company-supplied hardware must request it before November 10, and everyone must sign the digital acknowledgment within 5 days.",
      deadlines: [
        {
          date: "Within 5 Business Days",
          description: "Sign digital acknowledgment receipt on the employee intranet portal."
        },
        {
          date: "November 10, 2024",
          description: "Deadline to file an expedited IT Equipment Request Ticket for subsidized hardware."
        },
        {
          date: "November 18, 2024 at 5:00 PM EST",
          description: "Hard cutoff to register hardware security key before legacy SMS 2FA is permanently deactivated."
        },
        {
          date: "November 25, 2024",
          description: "Cutoff to run device encryption scanner; non-compliant devices will have VPN and email revoked."
        }
      ],
      eligibility: [
        "Applies to all remote, hybrid, and on-site employees accessing corporate networks.",
        "Eligible for company-funded hardware tokens if requested through the helpdesk before November 10.",
        "BYOD personal laptops eligible for work access only after passing the automated endpoint security scan."
      ],
      checklist: [
        "Log into the employee portal and complete the digital acknowledgment signature within 5 days.",
        "Submit an IT hardware requisition ticket before November 10 if you need a physical security key.",
        "Enroll your approved hardware security token before November 18 at 5:00 PM EST.",
        "Run the endpoint security compliance scanner on all laptops used for work before November 25.",
        "Verify your VPN access and retain the scan completion certificate for your compliance file."
      ]
    }
  }
];
