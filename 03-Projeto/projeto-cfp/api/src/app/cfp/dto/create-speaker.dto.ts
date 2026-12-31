import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { IsBoolean, IsEmail, IsNotEmpty, IsString } from 'class-validator';

/**
 * Validated request payload for creating a CFP speaker submission.
 */
export class CreateSpeakerDto implements Omit<SpeakerDTO, 'id'> {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsNotEmpty()
  talkTitle!: string;

  @IsBoolean()
  isGDE!: boolean;
}
