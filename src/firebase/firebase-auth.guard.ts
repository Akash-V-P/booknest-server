// import {
//   CanActivate,
//   ExecutionContext,
//   Injectable,
//   UnauthorizedException,
// } from '@nestjs/common';
// import * as admin from '../firebase/firebase-admin';

// @Injectable()
// export class FirebaseAuthGuard implements CanActivate {
//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const request = context.switchToHttp().getRequest();
//     const authHeader = request.headers.authorization;

//     if (!authHeader?.startsWith('Bearer ')) {
//       throw new UnauthorizedException(
//         'Missing or invalid Authorization header',
//       );
//     }

//     const idToken = authHeader.split('Bearer ')[1];

//     try {
//       const decodedToken = await admin.auth().verifyIdToken(idToken);
//       request.user = { uid: decodedToken.uid }; // attach UID to request
//       return true;
//     } catch (error) {
//       throw new UnauthorizedException('Invalid or expired Firebase token');
//     }
//   }
// }

// import {
//   CanActivate,
//   ExecutionContext,
//   Injectable,
//   UnauthorizedException,
// } from '@nestjs/common';
// import { Request } from 'express';
// import { admin } from './firebase-admin.config';

// @Injectable()
// export class FirebaseAuthGuard implements CanActivate {
//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const request = context.switchToHttp().getRequest<Request>();
//     const token = this.extractToken(request);

//     if (!token) {
//       throw new UnauthorizedException('No token provided');
//     }

//     try {
//       const decodedToken = await admin.auth().verifyIdToken(token);
//       request['user'] = decodedToken;
//       return true;
//     } catch (error) {
//       console.error('Firebase token verification failed:', error);
//       throw new UnauthorizedException('Invalid Firebase token');
//     }
//   }

//   private extractToken(request: Request): string | null {
//     const authHeader = request.headers['authorization'];
//     if (!authHeader) return null;
//     const parts = authHeader.split(' ');
//     return parts.length === 2 && parts[0] === 'Bearer' ? parts[1] : null;
//   }
// }

// src/firebase/firebase-auth.guard.ts
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { FirebaseService } from './firebase.service';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(private readonly firebaseService: FirebaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization?.split('Bearer ')[1];

    if (!token) throw new UnauthorizedException('No token provided');

    try {
      const decoded = await this.firebaseService.verifyIdToken(token);
      req.user = decoded;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
