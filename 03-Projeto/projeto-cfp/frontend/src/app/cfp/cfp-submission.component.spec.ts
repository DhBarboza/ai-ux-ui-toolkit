import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpeakerDTO } from '@projeto-cfp/shared-types';
import { CfpSubmissionComponent } from './cfp-submission.component';

describe('CfpSubmissionComponent', () => {
  let fixture: ComponentFixture<CfpSubmissionComponent>;
  let component: CfpSubmissionComponent;
  let element: HTMLElement;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CfpSubmissionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(CfpSubmissionComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  function setInputValue(selector: string, value: string): HTMLInputElement {
    const input = element.querySelector(selector) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    return input;
  }

  function blurInput(selector: string): HTMLInputElement {
    const input = element.querySelector(selector) as HTMLInputElement;
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    return input;
  }

  function fillValidForm(): void {
    setInputValue('#cfp-name', 'Ana Silva');
    setInputValue('#cfp-email', 'ana@example.com');
    setInputValue('#cfp-talk-title', 'Angular Signals na Prática');
    const checkbox = element.querySelector('#cfp-is-gde') as HTMLInputElement;
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  it('should initialize Signals with default values and disable the submit button', () => {
    expect(component.name()).toBe('');
    expect(component.email()).toBe('');
    expect(component.talkTitle()).toBe('');
    expect(component.isGDE()).toBe(false);
    expect(component.isSubmitting()).toBe(false);
    expect(component.isFormValid()).toBe(false);
    expect(component.isSubmitDisabled()).toBe(true);

    const submitButton = element.querySelector(
      'button[type="submit"]'
    ) as HTMLButtonElement;
    expect(submitButton.disabled).toBe(true);
    expect(submitButton.getAttribute('aria-disabled')).toBe('true');
    expect(submitButton.getAttribute('aria-busy')).toBe('false');
  });

  it('should associate labels and aria-required attributes with required controls', () => {
    const requiredFields = [
      { id: 'cfp-name', label: 'Nome completo' },
      { id: 'cfp-email', label: 'E-mail' },
      { id: 'cfp-talk-title', label: 'Título da palestra' },
    ];

    for (const field of requiredFields) {
      const label = element.querySelector(`label[for="${field.id}"]`);
      const input = element.querySelector(`#${field.id}`);
      expect(label?.textContent).toContain(field.label);
      expect(input?.getAttribute('aria-required')).toBe('true');
      expect(input?.getAttribute('aria-invalid')).toBe('false');
    }

    const gdeLabel = element.querySelector('label[for="cfp-is-gde"]');
    expect(gdeLabel?.textContent).toContain('GDE');
  });

  it('should expose aria-invalid, aria-describedby, and live alert messages for touched invalid fields', () => {
    const nameInput = blurInput('#cfp-name');
    expect(nameInput.getAttribute('aria-invalid')).toBe('true');
    expect(nameInput.getAttribute('aria-describedby')).toBe('cfp-name-error');

    const nameError = element.querySelector('#cfp-name-error');
    expect(nameError?.getAttribute('role')).toBe('alert');
    expect(nameError?.getAttribute('aria-live')).toBe('polite');

    setInputValue('#cfp-email', 'email-invalido');
    const emailInput = blurInput('#cfp-email');
    expect(emailInput.getAttribute('aria-invalid')).toBe('true');
    expect(emailInput.getAttribute('aria-describedby')).toBe('cfp-email-error');
    expect(element.querySelector('#cfp-email-error')?.textContent).toContain(
      'e-mail válido'
    );

    const talkInput = blurInput('#cfp-talk-title');
    expect(talkInput.getAttribute('aria-invalid')).toBe('true');
    expect(talkInput.getAttribute('aria-describedby')).toBe(
      'cfp-talk-title-error'
    );
  });

  it('should enable the submit button when all required fields are valid', () => {
    fillValidForm();

    expect(component.isFormValid()).toBe(true);
    expect(component.isSubmitDisabled()).toBe(false);

    const submitButton = element.querySelector(
      'button[type="submit"]'
    ) as HTMLButtonElement;
    expect(submitButton.disabled).toBe(false);
    expect(submitButton.getAttribute('aria-disabled')).toBe('false');
  });

  it('should block resubmission while request is pending and announce success on completion', () => {
    fillValidForm();

    const form = element.querySelector('form') as HTMLFormElement;
    const submitButton = element.querySelector(
      'button[type="submit"]'
    ) as HTMLButtonElement;

    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(true);
    expect(component.isSubmitDisabled()).toBe(true);
    expect(submitButton.disabled).toBe(true);
    expect(form.getAttribute('aria-busy')).toBe('true');
    expect(submitButton.getAttribute('aria-busy')).toBe('true');

    // Attempt a duplicate submission while pending
    form.dispatchEvent(new Event('submit'));
    const req = httpMock.expectOne('/api/cfp');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Ana Silva',
      email: 'ana@example.com',
      talkTitle: 'Angular Signals na Prática',
      isGDE: true,
    });

    const createdSpeaker: SpeakerDTO = {
      id: 'speaker-1',
      name: 'Ana Silva',
      email: 'ana@example.com',
      talkTitle: 'Angular Signals na Prática',
      isGDE: true,
    };
    req.flush(createdSpeaker);
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(false);
    expect(component.name()).toBe('');
    expect(component.email()).toBe('');
    expect(component.talkTitle()).toBe('');
    expect(component.isGDE()).toBe(false);
    expect(submitButton.disabled).toBe(true);

    const status = element.querySelector('[role="status"]');
    expect(status?.getAttribute('aria-live')).toBe('polite');
    expect(status?.textContent).toContain('Angular Signals na Prática');
    expect(status?.textContent).toContain('Ana Silva');
  });

  it('should announce error and re-enable submit button when submission fails', () => {
    fillValidForm();

    const form = element.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    const req = httpMock.expectOne('/api/cfp');
    req.flush(
      { message: ['Dados inválidos'] },
      { status: 400, statusText: 'Bad Request' }
    );
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(false);
    expect(component.isSubmitDisabled()).toBe(false);
    expect(component.name()).toBe('Ana Silva');

    const alert = element.querySelector('.feedback-error[role="alert"]');
    expect(alert?.textContent).toContain('Dados inválidos');
  });
});
