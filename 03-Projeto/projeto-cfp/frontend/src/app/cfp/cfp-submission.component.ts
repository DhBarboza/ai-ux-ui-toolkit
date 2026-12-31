import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { CfpService } from './cfp.service';

interface TouchedFields {
  name: boolean;
  email: boolean;
  talkTitle: boolean;
}

interface ValidationErrors {
  name: string | null;
  email: string | null;
  talkTitle: string | null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_TOUCHED: TouchedFields = {
  name: false,
  email: false,
  talkTitle: false,
};

@Component({
  selector: 'app-cfp-submission',
  standalone: true,
  templateUrl: './cfp-submission.component.html',
  styleUrl: './cfp-submission.component.css',
})
export class CfpSubmissionComponent {
  private readonly cfpService = inject(CfpService);

  readonly name = signal('');
  readonly email = signal('');
  readonly talkTitle = signal('');
  readonly isGDE = signal(false);
  readonly isSubmitting = signal(false);
  readonly touched = signal<TouchedFields>({ ...INITIAL_TOUCHED });
  readonly submitError = signal<string | null>(null);
  readonly submittedSpeaker = signal<SpeakerDTO | null>(null);

  readonly errors = computed<ValidationErrors>(() => {
    const trimmedName = this.name().trim();
    const trimmedEmail = this.email().trim();
    const trimmedTalkTitle = this.talkTitle().trim();

    const nameError = trimmedName ? null : 'O nome completo é obrigatório.';

    let emailError: string | null = null;
    if (!trimmedEmail) {
      emailError = 'O e-mail é obrigatório.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      emailError = 'Informe um endereço de e-mail válido.';
    }

    const talkTitleError = trimmedTalkTitle
      ? null
      : 'O título da palestra é obrigatório.';

    return {
      name: nameError,
      email: emailError,
      talkTitle: talkTitleError,
    };
  });

  readonly showNameError = computed(
    () => this.touched().name && this.errors().name !== null
  );
  readonly showEmailError = computed(
    () => this.touched().email && this.errors().email !== null
  );
  readonly showTalkTitleError = computed(
    () => this.touched().talkTitle && this.errors().talkTitle !== null
  );

  readonly isFormValid = computed(() => {
    const currentErrors = this.errors();
    return (
      currentErrors.name === null &&
      currentErrors.email === null &&
      currentErrors.talkTitle === null
    );
  });

  readonly isSubmitDisabled = computed(
    () => !this.isFormValid() || this.isSubmitting()
  );

  onNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.name.set(input.value);
    this.submitError.set(null);
  }

  onEmailInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.email.set(input.value);
    this.submitError.set(null);
  }

  onTalkTitleInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.talkTitle.set(input.value);
    this.submitError.set(null);
  }

  onIsGdeChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.isGDE.set(input.checked);
  }

  markTouched(field: keyof TouchedFields): void {
    this.touched.update((current) => ({ ...current, [field]: true }));
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.touched.set({ name: true, email: true, talkTitle: true });

    if (this.isSubmitDisabled()) {
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(null);
    this.submittedSpeaker.set(null);

    this.cfpService
      .submitSpeaker({
        name: this.name().trim(),
        email: this.email().trim(),
        talkTitle: this.talkTitle().trim(),
        isGDE: this.isGDE(),
      })
      .subscribe({
        next: (speaker) => {
          this.submittedSpeaker.set(speaker);
          this.isSubmitting.set(false);
          this.resetForm();
        },
        error: (err: unknown) => {
          this.isSubmitting.set(false);
          this.submitError.set(this.extractErrorMessage(err));
        },
      });
  }

  private resetForm(): void {
    this.name.set('');
    this.email.set('');
    this.talkTitle.set('');
    this.isGDE.set(false);
    this.touched.set({ ...INITIAL_TOUCHED });
  }

  private extractErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiMessage = error.error?.message;
      if (Array.isArray(apiMessage) && apiMessage.length > 0) {
        return apiMessage.join(' ');
      }
      if (typeof apiMessage === 'string' && apiMessage.trim().length > 0) {
        return apiMessage;
      }
    }

    return 'Não foi possível enviar sua proposta. Tente novamente.';
  }
}
