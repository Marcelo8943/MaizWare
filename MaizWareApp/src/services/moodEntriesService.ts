import { apiClient } from '@/services/apiClient';

export type EmotionDto = {
  emotionId: number;
  emotionName: string;
  emoji?: string;
  sortOrder: number;
  isActive: boolean;
};

export type MoodEntryDto = {
  moodEntryId: number;
  userId: number;
  emotionId: number;
  emotionName: string;
  emoji?: string;
  intensity: number;
  notes?: string;
  registeredAt: string;
};

export type CreateMoodEntryRequest = {
  userId: number;
  emotionId: number;
  intensity: number;
  notes?: string;
};

export type UpdateMoodEntryRequest = {
  emotionId: number;
  intensity: number;
  notes?: string;
};

export const moodEntriesService = {
  getEmotions: () => apiClient.get<EmotionDto[]>('/moodentries/emotions'),
  getUserMoodEntries: (userId: number) =>
    apiClient.get<MoodEntryDto[]>(`/moodentries/user/${userId}`),
  getMoodEntry: (moodEntryId: number) =>
    apiClient.get<MoodEntryDto>(`/moodentries/${moodEntryId}`),
  createMoodEntry: (request: CreateMoodEntryRequest) =>
    apiClient.post<MoodEntryDto>('/moodentries', request),
  updateMoodEntry: (moodEntryId: number, request: UpdateMoodEntryRequest) =>
    apiClient.put<MoodEntryDto>(`/moodentries/${moodEntryId}`, request),
  deleteMoodEntry: (moodEntryId: number) =>
    apiClient.delete<void>(`/moodentries/${moodEntryId}`),
};

