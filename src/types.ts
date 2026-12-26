export type AppLanguage = 'en' | 'hi';
export type ThemeMode = 'light' | 'dark';
export type NavTab = 'dashboard' | 'packages' | 'exchange' | 'tasks' | 'hashtags';
export type ExchangeSubTab = 'community' | 'reels' | 'promote';

export type IndianLanguage =
  | 'Hindi'
  | 'English'
  | 'Hinglish'
  | 'Marathi'
  | 'Gujarati'
  | 'Tamil'
  | 'Telugu'
  | 'Kannada'
  | 'Malayalam'
  | 'Bengali'
  | 'Punjabi'
  | 'Odia'
  | 'Assamese'
  | 'Urdu';

export type CreatorNiche =
  | 'Lifestyle'
  | 'Travel'
  | 'Tech'
  | 'Food'
  | 'Fitness'
  | 'Fashion'
  | 'Comedy'
  | 'Education';

export interface GrowthPackage {
  id: string;
  target: number;
  label: string;
  labelHi: string;
  tierName: string;
  tierNameHi: string;
  estimatedDays: string;
  estimatedDaysHi: string;
  dailyPace: string;
  dailyPaceHi: string;
  reelsPerWeek: number;
  bonusPoints: number;
  focusSummary: string;
  focusSummaryHi: string;
}

export interface DailyGrowthEntry {
  date: string; // YYYY-MM-DD
  totalFollowers: number;
  gained: number;
  unfollowed: number;
  reelsPosted: number;
}

export interface CreatorListing {
  id: string;
  handle: string;
  displayName: string;
  state: string;
  city: string;
  language: IndianLanguage;
  niche: CreatorNiche;
  followers: number;
  bio: string;
  avatarUrl?: string;
  monogram: string;
  accentGradient: string;
  rewardPoints: number;
  isMutual: boolean;
  isUserListing?: boolean;
  followedAt?: string;
}

export interface ReelCampaign {
  id: string;
  creatorHandle: string;
  creatorName: string;
  title: string;
  state: string;
  language: IndianLanguage;
  niche: CreatorNiche;
  hookTag: string;
  targetViews: number;
  currentViews: number;
  pointsReward: number;
  pointsCost?: number;
  coverUrl?: string;
  gradientClass: string;
  engaged: boolean;
  isUserCampaign?: boolean;
  createdAt: string;
}

export interface DailyTask {
  id: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  category: 'engagement' | 'content' | 'community' | 'retention';
  points: number;
  completed: boolean;
  safetyNoteEn: string;
  safetyNoteHi: string;
}

export interface PointTransaction {
  id: string;
  labelEn: string;
  labelHi: string;
  amount: number; // positive = earned, negative = spent
  timestamp: string;
}

export interface HashtagPack {
  id: string;
  title: string;
  titleHi: string;
  niche: CreatorNiche | 'Regional' | 'Trending';
  language: IndianLanguage;
  state: string;
  estimatedPosts: string;
  tags: string[];
}

export interface SavedHashtagSet {
  id: string;
  name: string;
  tags: string[];
  createdAt: string;
}

export interface UserProfile {
  handle: string;
  displayName: string;
  state: string;
  language: IndianLanguage;
  niche: CreatorNiche;
  bio: string;
  currentFollowers: number;
  startingFollowers: number;
  activePackageId: string;
  apiConnectionMode: 'handle_only' | 'official_oauth_pending';
  avatarUrl: string;
}

export interface AppState {
  appLanguage: AppLanguage;
  theme: ThemeMode;
  profile: UserProfile;
  points: number;
  streakDays: number;
  dailyOrganicActionsUsed: number;
  dailyOrganicActionLimit: number;
  lastResetDate: string;
  growthHistory: DailyGrowthEntry[];
  creators: CreatorListing[];
  reels: ReelCampaign[];
  tasks: DailyTask[];
  transactions: PointTransaction[];
  savedHashtagSets: SavedHashtagSet[];
}
