import { Injectable } from '@nestjs/common';
import { FirebaseService } from 'src/firebase/firebase.service';
import { followDto } from './dto/follow.dto';
import * as admin from 'firebase-admin';
import {
  FollowerMetadata,
  UserProfile,
  FollowerResponseDTO,
} from './dto/getFollowersDto';
import { FollowingMetadata, FollowingResponseDTO } from './dto/getFollowingDto';

@Injectable()
export class FollowRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;
  private readonly db: FirebaseFirestore.Firestore;
  private readonly FieldValue = admin.firestore.FieldValue;

  constructor(private readonly firebaseService: FirebaseService) {
    this.db = this.firebaseService.getFirestore();
    this.collection = this.db.collection('users');
  }

  async followUser(dto: followDto) {
    //follower->user who followes, followee-> user being followed
    const { followerUid, followeeUid } = dto;
    if (followerUid === followeeUid) {
      throw new Error('Dumbass you cannot follow yourself');
    }

    const currentTime = new Date().toISOString();

    const batch = this.db.batch();
    batch.set(
      this.collection.doc(followerUid).collection('following').doc(followeeUid),
      { followedAt: currentTime },
    );
    batch.set(
      this.collection.doc(followeeUid).collection('followers').doc(followerUid),
      { followedAt: currentTime },
    );
    await batch.commit();
    await this.incrementFollowerCount(followeeUid);
    await this.incrementFollowingCount(followerUid);
  }

  async unfollowUser(dto: followDto) {
    //follower->user who unfollowes ,followee-> user being unfollowed
    const { followerUid, followeeUid } = dto;

    if (followerUid === followeeUid) {
      throw new Error('Dumbass you cannot unfollow yourself');
    }

    const batch = this.db.batch();
    batch.delete(
      this.collection.doc(followerUid).collection('following').doc(followeeUid),
    );
    batch.delete(
      this.collection.doc(followeeUid).collection('followers').doc(followerUid),
    );
    await batch.commit();
    await this.decrementFollowerCount(followeeUid);
    await this.decrementFollowingCount(followerUid);
  }

  async getFollowers(userId: string): Promise<FollowerResponseDTO[]> {
    const snapshot = await this.collection
      .doc(userId)
      .collection('followers')
      .get();

    if (snapshot.empty) {
      throw new Error('no followers yet');
    }

    const followers = await Promise.all(
      snapshot.docs.map(async (docs) => {
        const followerMeta = docs.data() as FollowerMetadata;

        const userdocsSnap = await this.collection.doc(docs.id).get();
        const userData = userdocsSnap.data() as UserProfile;

        if (!userData) {
          throw new Error(`user not found: ${docs.id}`);
        }

        return {
          id: docs.id,
          username: userData.username,
          profilePicture: userData.profilePicture,
          followedAt: followerMeta.followedAt,
        };
      }),
    );

    return followers;
  }

  async getFollowing(userId: string): Promise<FollowingResponseDTO[]> {
    const snapshot = await this.collection
      .doc(userId)
      .collection('following')
      .get();

    if (snapshot.empty) {
      throw new Error('no following yet');
    }

    const following = await Promise.all(
      snapshot.docs.map(async (docs) => {
        const followingMeta = docs.data() as FollowingMetadata;

        const userdocsSnap = await this.collection.doc(docs.id).get();
        const userdata = userdocsSnap.data() as UserProfile;

        if (!userdata) {
          throw new Error(`user not found: ${docs.id}`);
        }

        return {
          id: docs.id,
          username: userdata.username,
          profilePicture: userdata.profilePicture,
          followedAt: followingMeta.followedAt,
        };
      }),
    );

    return following;
  }

  async getFollowerCount(userId: string): Promise<number> {
    const userDocsSnap = await this.collection.doc(userId).get();
    const userData = userDocsSnap.data() as UserProfile;

    if (!userData) {
      throw new Error(`user not found: ${userId}`);
    }

    const followerCount = userData.followerCount;

    return followerCount;
  }

  async getFollowingCount(userId: string): Promise<number> {
    const userDocSnap = await this.collection.doc(userId).get();
    const userdata = userDocSnap.data() as UserProfile;

    if (!userdata) {
      throw new Error(`user not found: ${userId}`);
    }

    const followingCount = userdata.followingCount;

    return followingCount;
  }

  async isFollowing(userId: string, targetUserId: string): Promise<boolean> {
    const userFollowingSnap = await this.collection
      .doc(userId)
      .collection('following')
      .doc(targetUserId)
      .get();

    return userFollowingSnap.exists;
  }

  async incrementFollowerCount(followeeUid: string) {
    await this.collection.doc(followeeUid).update({
      followerCount: this.FieldValue.increment(1),
    });
  }

  async decrementFollowerCount(followeeUid: string) {
    await this.collection.doc(followeeUid).update({
      followerCount: this.FieldValue.increment(-1),
    });
  }

  async incrementFollowingCount(followerUid: string) {
    await this.collection.doc(followerUid).update({
      followingCount: this.FieldValue.increment(1),
    });
  }

  async decrementFollowingCount(followerUid: string) {
    await this.collection.doc(followerUid).update({
      followingCount: this.FieldValue.increment(-1),
    });
  }
}
