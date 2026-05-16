export interface User {
  id: string;
  username: string;
  displayName: string;
  photoURL: string;
  bio?: string;
  isCreator?: boolean;
  socialScore: number;
  mood?: string;
  followersCount: number;
  followingCount: number;
  badgeIds: string[];
}

export interface Post {
  id: string;
  userId: string;
  type: 'image' | 'video' | 'text' | 'ai-generated' | 'audio';
  contentUrl?: string;
  caption: string;
  thumbnailUrl?: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  createdAt: number;
  tags: string[];
  isPremium?: boolean;
}

export interface Story {
  id: string;
  userId: string;
  contentUrl: string;
  type: 'image' | 'video';
  createdAt: number;
  expireAt: number;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text?: string;
  fileUrl?: string;
  type: 'text' | 'image' | 'video' | 'voice' | 'file';
  createdAt: number;
}
