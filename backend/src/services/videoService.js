import { randomUUID } from 'crypto';

export const createRoomToken = (appointmentId, user) => ({
  roomId: `room_${appointmentId}`,
  token: randomUUID(),
  participant: { id: user.id, role: user.role }
});

export default { createRoomToken };

