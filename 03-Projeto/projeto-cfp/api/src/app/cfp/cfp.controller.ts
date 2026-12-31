import {
  Body,
  Controller,
  Get,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { CfpService } from './cfp.service';
import { CreateSpeakerDto } from './dto/create-speaker.dto';

/**
 * HTTP controller for Call for Papers (CFP) submissions.
 */
@Controller('cfp')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class CfpController {
  constructor(private readonly cfpService: CfpService) {}

  @Post()
  create(@Body() dto: CreateSpeakerDto): SpeakerDTO {
    return this.cfpService.create(dto);
  }

  @Get()
  findAll(): SpeakerDTO[] {
    return this.cfpService.findAll();
  }
}
