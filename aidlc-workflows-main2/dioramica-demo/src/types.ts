export interface FeedPost {
  id: string;
  characterId: string;
  characterName: string;
  characterAvatar: string;
  content: string;
  timestamp: string;
  isBadded?: boolean;      // バッドボタン押下済みフラグ
  isDissonance?: boolean;  // 不協和音投稿フラグ（内部管理用）
}

export interface PileOnOptions {
  apiKey: string;
  targetCharacterId: string;
  targetCharacterName: string;
  profile: UserProfile;
  diaryEntries: DiaryEntry[];
  calendarEvents: CalendarEvent[];
}

export interface UserProfile {
  name: string;
  age: number;
  occupation: string;
  hobbies: string[];
  interests: string[];
  recentEvents: string;
  freeText: string;
}

export interface DiaryEntry {
  id: string;
  date: string;
  mood: string;
  todayEvents: string;
  tomorrowPlans: string;
  freeNotes: string;
}

export interface CalendarEvent {
  date: string;
  time: string;
  title: string;
}

export interface QuestionItem {
  id: string;
  characterId: string;
  characterName: string;
  characterAvatar: string;
  questionText: string;
  answerText: string | null;
  reactionText: string | null;
  status: "unanswered" | "answered";
  createdAt: string;
}

export type TabId = "home" | "questions" | "mypage" | "settings";
