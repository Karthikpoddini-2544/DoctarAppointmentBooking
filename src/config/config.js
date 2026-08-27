const readEnv = (key, fallback = '') => {
  const value = import.meta.env[key];
  return value === undefined || value === null ? fallback : String(value);
};

export const config = {
  appName: 'Book A Doctor',
  appUrl: 'https://book-a-doctor.vercel.app',

  /* Google Forms direct submission (optional).
     Leave empty to use the Google Apps Script Web App or demo mode. */
  googleFormUrl: readEnv('VITE_GOOGLE_FORM_URL'),

  /* Google Apps Script Web App (recommended for dashboards).
     Handles GET /appointments, GET /doctors and POST /appointment/status */
  googleSheetsWebAppUrl: readEnv('VITE_GOOGLE_SHEETS_WEBAPP_URL'),

  /* AI recommendation (optional).
     PROVDER: 'ollama' | 'openai' | 'none'
     Leave API URL empty to use the built-in rule-based fallback. */
  ai: {
    provider: readEnv('VITE_AI_PROVIDER', 'none'),
    apiUrl: readEnv('VITE_AI_API_URL'),
    model: readEnv('VITE_AI_MODEL', 'llama3.2'),
    apiKey: readEnv('VITE_AI_API_KEY'),
    timeoutMs: Number(readEnv('VITE_AI_TIMEOUT_MS', '8000')),
  },

  feedbackFormUrl: readEnv('VITE_GOOGLE_FEEDBACK_FORM_URL'),
};

export const isLiveMode = () =>
  Boolean(config.googleSheetsWebAppUrl || config.googleFormUrl);

export const isDemoMode = () => !isLiveMode();
