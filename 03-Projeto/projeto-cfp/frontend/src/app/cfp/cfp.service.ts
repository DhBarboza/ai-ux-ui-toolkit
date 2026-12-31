import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { Observable } from 'rxjs';

export type CreateSpeakerPayload = Omit<SpeakerDTO, 'id'>;

@Injectable({
  providedIn: 'root',
})
export class CfpService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = '/api/cfp';

  submitSpeaker(payload: CreateSpeakerPayload): Observable<SpeakerDTO> {
    return this.http.post<SpeakerDTO>(this.endpoint, payload);
  }
}
