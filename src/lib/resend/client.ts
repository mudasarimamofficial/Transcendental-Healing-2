import { Resend } from 'resend';

// Only instantiate if the API key exists, allowing the build to pass 
// even if environment variables are not yet configured.
export const resend = process.env.RESEND_API_KEY 
  ? new Resend(process.env.RESEND_API_KEY)
  : null;
