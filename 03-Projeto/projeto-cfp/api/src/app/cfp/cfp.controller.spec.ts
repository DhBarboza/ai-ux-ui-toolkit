import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CfpController } from './cfp.controller';
import { CfpService } from './cfp.service';
import { CreateSpeakerDto } from './dto/create-speaker.dto';

describe('CfpController', () => {
  let controller: CfpController;
  let validationPipe: ValidationPipe;

  const validPayload = {
    name: 'Ana Silva',
    email: 'ana@example.com',
    talkTitle: 'Angular Signals na Prática',
    isGDE: true,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CfpController],
      providers: [CfpService],
    }).compile();

    controller = module.get<CfpController>(CfpController);
    validationPipe = new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    });
  });

  const validateBody = (payload: unknown) =>
    validationPipe.transform(payload, {
      type: 'body',
      metatype: CreateSpeakerDto,
    });

  describe('create', () => {
    it('should validate and create a valid SpeakerDTO', async () => {
      const dto = (await validateBody(validPayload)) as CreateSpeakerDto;
      const result = controller.create(dto);

      expect(result).toEqual({
        id: expect.any(String),
        ...validPayload,
      });
      expect(controller.findAll()).toEqual([result]);
    });

    it.each([
      ['missing name', { email: 'ana@example.com', talkTitle: 'Signals', isGDE: false }],
      ['empty name', { ...validPayload, name: '' }],
      ['missing email', { name: 'Ana Silva', talkTitle: 'Signals', isGDE: false }],
      ['empty email', { ...validPayload, email: '' }],
      ['invalid email', { ...validPayload, email: 'invalid-email' }],
      ['missing talkTitle', { name: 'Ana Silva', email: 'ana@example.com', isGDE: false }],
      ['empty talkTitle', { ...validPayload, talkTitle: '' }],
      ['non-boolean isGDE (string)', { ...validPayload, isGDE: 'true' }],
      ['non-boolean isGDE (number)', { ...validPayload, isGDE: 1 }],
      ['extra non-whitelisted property', { ...validPayload, role: 'admin' }],
    ])('should reject %s with 400 Bad Request', async (_label, invalidPayload) => {
      await expect(validateBody(invalidPayload)).rejects.toThrow(
        BadRequestException,
      );
    });
  });
});
