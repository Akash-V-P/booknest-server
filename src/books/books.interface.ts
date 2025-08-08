// Books.interface
export interface Book {
  id: string; // Firestore document ID
  authorId: string;
  authorName: string;
  title: string;
  description: string;
  gener: string;
  coverImageUrl: string;
  samplePdfUrl: string;
  isFree: boolean;
  price: number;
  createdAt: string; // ISO string
}
