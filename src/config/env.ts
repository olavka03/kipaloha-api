import dotenv from 'dotenv';

dotenv.config({ path: '.env' });

export const PORT = process.env.PORT || 3001;
export const TRUSTPILOT_API_KEY = process.env.TRUSTPILOT_API_KEY;
export const TRUSTPILOT_BUID = process.env.TRUSTPILOT_BUID;
