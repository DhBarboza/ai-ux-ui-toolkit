/**
 * Data Transfer Object representing a speaker submission.
 */
export interface SpeakerDTO {
  id: string;
  name: string;
  email: string;
  talkTitle: string;
  isGDE: boolean;
}
