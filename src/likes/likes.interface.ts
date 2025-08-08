export interface Like {
  id: string; // Firestore document ID
  bookId: string;
  bookTitle: string;
  userId: string;
  userName: string;
  createdAt: string; // ISO string (timestamp stored as string)
}
