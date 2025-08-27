import { TRUSTPILOT_API_KEY } from '@config/env';
import axios from 'axios';

export const trustpilotHttpClient = axios.create({
  baseURL: 'https://api.trustpilot.com/v1',
  headers: {
    'Content-Type': 'application/json',
    apikey: TRUSTPILOT_API_KEY,
  },
});
