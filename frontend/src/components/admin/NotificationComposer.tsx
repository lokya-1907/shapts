import { useState } from 'react';
import type { ChangeEvent } from 'react';
import toast from 'react-hot-toast';
import { sendNotification } from '../../api/admin';

const NotificationComposer = () => {
  const [payload, setPayload] = useState({
    title: '',
    body: '',
    audience: 'all',
    channels: ['in_app']
  });

  const toggleChannel = (channel: string) => {
    setPayload((prev) => {
      const exists = prev.channels.includes(channel);
      return {
        ...prev,
        channels: exists ? prev.channels.filter((c) => c !== channel) : [...prev.channels, channel]
      };
    });
  };

  const handleSend = async () => {
    await sendNotification(payload);
    toast.success('Notification queued');
  };

  return (
    <div className="card p-5 space-y-4">
      <div>
        <p className="text-sm text-slate-500">Engagement</p>
        <h3 className="text-xl font-semibold">Broadcast notification</h3>
      </div>
      <input
        className="input"
        placeholder="Title"
        value={payload.title}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setPayload({ ...payload, title: e.target.value })}
      />
      <textarea
        className="input min-h-[120px]"
        placeholder="Message"
        value={payload.body}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setPayload({ ...payload, body: e.target.value })}
      />
      <select
        className="input"
        value={payload.audience}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => setPayload({ ...payload, audience: e.target.value })}
      >
        <option value="all">All users</option>
        <option value="patients">Patients</option>
        <option value="doctors">Doctors</option>
      </select>
      <div className="flex gap-2">
        {['in_app', 'email', 'sms'].map((channel) => (
          <button
            key={channel}
            onClick={() => toggleChannel(channel)}
            className={`px-3 py-2 rounded-full border text-sm ${
              payload.channels.includes(channel)
                ? 'bg-brand text-white border-brand'
                : 'border-slate-200 text-slate-600'
            }`}
          >
            {channel.toUpperCase()}
          </button>
        ))}
      </div>
      <button className="btn-primary w-full" onClick={handleSend}>
        Send notification
      </button>
    </div>
  );
};

export default NotificationComposer;

