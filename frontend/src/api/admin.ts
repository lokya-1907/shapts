import client from './client';

export const fetchAnalytics = async () => {
  const { data } = await client.get('/admin/analytics');
  return data.cards;
};

export const sendNotification = async (payload: {
  title: string;
  body: string;
  audience: string;
  channels: string[];
}) => {
  const { data } = await client.post('/admin/notifications', payload);
  return data.data;
};

