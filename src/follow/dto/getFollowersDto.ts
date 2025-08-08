export interface FollowerMetadata {
  followedAt: FirebaseFirestore.Timestamp;
}

export interface UserProfile {
  id: string;
  firebaseUid: string;
  username: string;
  bio?: string;
  profilePicture?: string;
  email?: string;
  followerCount: number;
  followingCount: number;
  books?: string[];
  booksCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface FollowerResponseDTO {
  id: string;
  username: string;
  profilePicture?: string;
  followedAt: FirebaseFirestore.Timestamp;
}
