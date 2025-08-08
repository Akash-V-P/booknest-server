export interface FollowingMetadata {
  followedAt: FirebaseFirestore.Timestamp;
}

export interface FollowingResponseDTO {
  id: string;
  username: string;
  profilePicture?: string;
  followedAt: FirebaseFirestore.Timestamp;
}

export interface FollowStatus {
  isFollowing: boolean;
}
