export interface MessageSettings {
  enabled: boolean;
  checkInterval: number;
  replyDelay: number;
  maxAgeHours: number;
  maxReplies: number;

  replyOnce: boolean;
  skipIfSellerReplied: boolean;
  ignoreDuplicates: boolean;
  skipAttachments: boolean;
  outsideWorkingHours: boolean;

  message: string;
}