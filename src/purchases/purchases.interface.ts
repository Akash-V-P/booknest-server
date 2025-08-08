export interface Purchase {
  id: string; // Firestore document ID
  bookId: string;
  bookTitle: string;
  bookCoverImage: string;
  userId: string;
  userName: string;
  price: number;
  createdAt: string; // ISO string
}
