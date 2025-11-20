import twilio from 'twilio';
import env from '../config/env.js';

let client;
if (env.twilio.sid && env.twilio.authToken) {
  client = twilio(env.twilio.sid, env.twilio.authToken);
}

export const sendSMS = async ({ to, body }) => {
  if (!client) {
    console.warn('Twilio credentials missing, skipping SMS');
    return null;
  }
  return client.messages.create({
    from: env.twilio.from,
    to,
    body
  });
};

export default { sendSMS };

