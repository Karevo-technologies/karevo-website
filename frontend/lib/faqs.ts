// Questions and answers, shared by the home page and /faq. Checked against
// the product on 30 December 2026: the visit QR works once and expires after
// 5 minutes; share links last 1 hour, 24 hours, 7 days or a single use;
// offline sharing keeps details on the phone behind the user's PIN.

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "What is the Karevo ID (K-ID)?",
    answer:
      "K-ID is your personal digital health identity: one secure profile that holds your medical records, test results and health history, with you in control. Whenever you need to share your records with a doctor, hospital or organisation, you do it from your phone.",
  },
  {
    question: "Who puts my records on K-ID?",
    answer:
      "Only verified labs, hospitals and clinics can add records to your profile. You can't upload or edit your own records. This is on purpose: it means every record on your profile is verified, and whoever receives it can trust it.",
  },
  {
    question: "How do I share my records with a doctor?",
    answer:
      "Show the visit QR code in the app and the clinic scans it. Each code works once and expires after five minutes, so nobody else can use it. You can also share a secure link: you choose which records it includes, and whether it lasts an hour, a day, a week or a single use.",
  },
  {
    question: "Is my health data safe?",
    answer:
      "Yes. Your records are encrypted, and no record leaves your profile without your approval. You can see who has access to your records and stop it at any time.",
  },
  {
    question: "What if I don't have internet at the hospital?",
    answer:
      "Turn on offline sharing in the app's settings before you go. A clinic can then read your details even without a connection. They stay encrypted on your phone and only open with your PIN.",
  },
  {
    question: "Do I have to pay to use K-ID?",
    answer:
      "Creating your K-ID account is free. A small monthly fee unlocks full record sharing features. Pricing is set specifically for Nigeria and will be confirmed at launch.",
  },
];
