// Questions and answers, shared by the home page (the first four) and /faq.
// Checked against the product on 30 December 2026: the visit QR works once
// and expires after 5 minutes; share links last 1 hour, 24 hours, 7 days or a
// single use; offline sharing keeps details on the phone behind the user's
// PIN. The Karevo API comes with version 2 (v2); its answer uses the
// team's own wording.

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "What is K-ID?",
    answer:
      "K-ID (short for Karevo ID) is your own health ID. It keeps your medical records, test results and health history in one safe place, and you are in charge of it. When a doctor or hospital needs your records, you share them from your phone.",
  },
  {
    question: "Who is behind K-ID?",
    answer:
      "Karevo Technologies, a health technology company based in Ogbomoso, Oyo State. We build simple tools that fix everyday problems in healthcare. K-ID is our first product, and more are on the way.",
  },
  {
    question: "Who puts my records on K-ID?",
    answer:
      "Only hospitals, clinics and labs we have checked can add records to your K-ID. You can't add or change records yourself. That is on purpose: every record on your K-ID came from a real hospital or lab, so whoever sees it can trust it.",
  },
  {
    question: "How do I share my records with a doctor?",
    answer:
      "Show the visit QR code in the app and the hospital scans it. Each code works once and stops working after five minutes, so nobody else can use it. You can also send a secure link: you choose which records it shows, and whether it lasts an hour, a day, a week or just one use.",
  },
  {
    question: "Are my health records safe?",
    answer:
      "Yes. Your records are encrypted, which means they are scrambled so only the right people can read them. No record leaves your K-ID unless you say yes, and you can see who has access and stop it any time.",
  },
  {
    question: "What if there is no internet at the hospital?",
    answer:
      "Turn on offline sharing in the app's settings before you go. The hospital can then read your details even without internet. They stay locked on your phone and only open with your PIN.",
  },
  {
    question: "Do I have to pay to use K-ID?",
    answer:
      "Signing up for K-ID is free. Some sharing features will need a small monthly fee. We will share the price, set for Nigeria, when we launch.",
  },
  {
    question: "What is the Karevo API?",
    answer:
      "The Karevo API is part of K-ID version 2 (v2). With it, existing hospital software (EHRs), telemedicine apps and insurers verify a K-ID, request records with the patient's consent and send new records back, without leaving their own product.",
  },
];
