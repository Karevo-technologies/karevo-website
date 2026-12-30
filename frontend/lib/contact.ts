// Checks for the contact form, shared by the form and the server route so
// both agree on what counts as a valid message.

export const LIMITS = { name: 120, email: 254, message: 5000 } as const;

export type ContactInput = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function checkContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) errors.email = "Enter a valid email address, like name@example.com.";

  if (!message) errors.message = "Write a message.";
  else if (message.length > LIMITS.message) errors.message = `Use ${LIMITS.message} characters or fewer.`;

  return errors;
}
