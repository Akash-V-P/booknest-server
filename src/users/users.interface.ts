export interface User {
  id: string;
  firebaseUid: string;
  email: string;
  username: string;
  profilePicture?: string;
  bio?: string;
  booksCount: number;
  followerCount: number;
  createdAt: string;
  updatedAt: string;
}
