import { Test, TestingModule } from '@nestjs/testing';
import { CfpService } from './cfp.service';
import { CreateSpeakerDto } from './dto/create-speaker.dto';

describe('CfpService', () => {
  let service: CfpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CfpService],
    }).compile();

    service = module.get<CfpService>(CfpService);
  });

  it('should start with an empty list of speakers', () => {
    expect(service.findAll()).toEqual([]);
  });

  it('should create a SpeakerDTO with a generated id and store it', () => {
    const dto: CreateSpeakerDto = {
      name: 'Ana Silva',
      email: 'ana@example.com',
      talkTitle: 'Angular Signals na Prática',
      isGDE: true,
    };

    const created = service.create(dto);

    expect(created).toEqual({
      id: expect.any(String),
      ...dto,
    });
    expect(created.id.length).toBeGreaterThan(0);
    expect(service.findAll()).toEqual([created]);
  });
});
