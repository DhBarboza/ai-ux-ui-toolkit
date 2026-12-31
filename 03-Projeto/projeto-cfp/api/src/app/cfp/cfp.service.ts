import { randomUUID } from 'crypto';
import { Injectable } from '@nestjs/common';
import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { CreateSpeakerDto } from './dto/create-speaker.dto';

/**
 * In-memory service managing Call for Papers (CFP) speaker submissions.
 */
@Injectable()
export class CfpService {
  private readonly speakers: SpeakerDTO[] = [];

  /**
   * Creates and stores a new speaker submission with a generated UUID.
   */
  create(dto: CreateSpeakerDto): SpeakerDTO {
    const speaker: SpeakerDTO = {
      id: randomUUID(),
      name: dto.name,
      email: dto.email,
      talkTitle: dto.talkTitle,
      isGDE: dto.isGDE,
    };

    this.speakers.push(speaker);
    return speaker;
  }

  /**
   * Returns all stored speaker submissions.
   */
  findAll(): SpeakerDTO[] {
    return [...this.speakers];
  }
}
