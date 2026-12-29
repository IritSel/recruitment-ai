# HOW? — מעקב מעבר מ-QA לאתר האמיתי / QA to production

Updated 2026-12-29. Every fully validated feature must be released to the real website; QA is only a testing environment.

Two distinct statuses: QA (עבר / לבדיקה / לא תקין / לא נבדק) and Production (לא הועבר / נבנה בקוד הייצור / נפרס / אומת באתר האמיתי).

Production gates: account authentication, server-backed data (not localStorage-only), user/company permissions, no QA data shown as real, Hebrew and English with RTL/LTR, and end-to-end production smoke tests with separate accounts.

## Five approved QA checks

| Feature | QA | Production implementation | Independently production-verified? |
|---|---|---|---|
| Open recruiter dashboard | עבר | /recruiter exists | No |
| Attention link opens /recruiter/review | עבר | route exists | No |
| Open recruiter review | עבר | route exists | No |
| Job filter shows QA jobs | עבר | UI exists | No — must use authorized real jobs |
| Filter screened-out applicants | עבר | UI exists | No — needs real application data |

Passing an interface test in QA does not prove that the live service supports real-data interactions. Never migrate sample candidates or fake jobs into live records.

## Current candidate/recruiter messaging

Question replies, interview selection and confirmation use browser localStorage key how-qa-application-actions-v1. This only synchronizes in the same browser, not between actual independent candidate and recruiter accounts.

Required: server-side storage with candidate/application/job/company relationships, row-level permissions, cross-device tests, bilingual UI, and removal of QA-only seeded messages from real flows.

## Workflow for all later approvals

1. Record QA evidence in QA_MASTER_CHECKLIST.md and mark עבר.
2. Implement the same behavior in real authenticated accounts backed by server storage.
3. Deploy while isolating all test data.
4. Verify end-to-end in Hebrew and English using separate accounts and browsers.
5. Mark production verified only with direct evidence.

Never publish candidate personal information without consent and working access controls.