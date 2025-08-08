export interface Broadcast {
  id: string; // Firestore document ID
  authorId: string;
  authorName: string;
  authorProfilePicture: string;
  title: string;
  description: string;
  isMessagingEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}
