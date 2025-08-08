export interface Comment {
  id: string; // Firestore document ID
  bookId: string;
  bookTitle: string;
  comment: string;
  createdAt: string; // ISO string (or Firebase timestamp if needed)
  userId: string;
  userName: string;
  userProfilePicture: string;
}
