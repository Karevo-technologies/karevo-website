// Where the Sign up / Log in buttons send people: the patient app.
// Set VITE_APP_URL (e.g. "https://app.karevo.com") in Vercel's environment
// variables. Locally it falls back to the patient app's dev server.
const APP_URL = (import.meta.env.VITE_APP_URL || "http://localhost:5174").replace(/\/+$/, "");

export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;
