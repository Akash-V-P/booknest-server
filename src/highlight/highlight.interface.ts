// ighlight.interface.ts
export interface Highlight {
  id: string; // Firestore document ID or custom section ID
  title: string;
  bookIds: string[];
  updatedAt: string; // ISO string format
  type: 'featured' | 'sales' | 'monthly'; // Limited to these values
}
