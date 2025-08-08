export interface BroadcastMessage {
  id: string;
  broadcastId: string;
  content: string;
  createdAt: string;
  messageType: 'text' | 'image' | 'video' | 'other';
  // senderId: string;
  // senderUserName: string;
  // senderProfilePicture: string;
}
