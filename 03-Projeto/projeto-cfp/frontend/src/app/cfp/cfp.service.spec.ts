import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { CfpService, CreateSpeakerPayload } from './cfp.service';

describe('CfpService', () => {
  let service: CfpService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(CfpService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should send POST /api/cfp with the speaker payload and return SpeakerDTO', () => {
    const payload: CreateSpeakerPayload = {
      name: 'Ana Silva',
      email: 'ana@example.com',
      talkTitle: 'Angular Signals na Prática',
      isGDE: true,
    };
    const response: SpeakerDTO = {
      id: 'speaker-123',
      ...payload,
    };

    let result: SpeakerDTO | undefined;
    service.submitSpeaker(payload).subscribe((speaker) => {
      result = speaker;
    });

    const req = httpMock.expectOne('/api/cfp');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(payload);

    req.flush(response);
    expect(result).toEqual(response);
  });
});
