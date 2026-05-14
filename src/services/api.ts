import { RedeemResponse } from '../types';

const BASE_URL = 'http://10.138.208.78:8000';
const API_KEY = '9568d1eec99d40d6492c3985ea66a57d0599612bb11e4715688dde64cc0d10f2';

const headers = {
  'Content-Type': 'application/json',
  'X-API-Key': API_KEY,
};

export const verifyCard = async (uid: string): Promise<boolean> => {
  try {
    const res = await fetch(`${BASE_URL}/tag/${uid}`, { headers });
    const data = await res.json();
    return data.status === 'ok';
  } catch {
    return true; // network error — don't clear the card, assume still valid
  }
};

export const redeemCode = async (code: string): Promise<RedeemResponse> => {
  const res = await fetch(`${BASE_URL}/tag/redeem`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ code }),
  });

  if (res.status === 404) throw new Error('not_found');
  if (res.status === 410) throw new Error('used_or_expired');
  if (!res.ok) throw new Error('server_error');

  return res.json();
};
