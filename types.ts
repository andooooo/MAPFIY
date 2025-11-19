export interface GeminiImageResponse {
  imageBase64: string;
  mimeType: string;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  EDITING = 'EDITING',
  ERROR = 'ERROR',
}

export interface HistoryItem {
  id: string;
  imageBase64: string;
  prompt: string;
  timestamp: number;
}