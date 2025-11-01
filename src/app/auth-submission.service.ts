import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, of, switchMap } from 'rxjs';
import { SubmittedPayload, SubmissionStatus, LoginForm } from './types';

@Injectable({
  providedIn: 'root',
})
export class AuthSubmissionService {
  private _payload$ = new BehaviorSubject<SubmittedPayload | null>(null);
  private _status$ = new BehaviorSubject<SubmissionStatus>('idle');
  private _errorMsg$ = new BehaviorSubject<string | null>(null);

  payload$ = this._payload$.asObservable();
  status$ = this._status$.asObservable();
  errorMsg$ = this._errorMsg$.asObservable();

  submit(formValue: LoginForm): void {
    this._status$.next('submitting');
    this._errorMsg$.next(null);
    of(formValue)
      .pipe(delay(1000))
      .subscribe({
        next: (value) => {
           const submittedAt = new Date().toLocaleString(undefined, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          });
          const payload: SubmittedPayload = {
            email: value.email,
            password: value.password,
            submittedAt: submittedAt,
          };
          this._payload$.next(payload);
          this._status$.next('success');
        },
        error: (err: unknown) => {
          this._status$.next('error');
          this._errorMsg$.next(
            err instanceof Error ? err.message : 'Unknown error'
          );
        },
      });
  }

  clear() {
    this._payload$.next(null);
    this._errorMsg$.next(null);
    this._status$.next('idle');
  }

  simulateError() {
    this._status$.next('error');
    this._errorMsg$.next('Simulated error.');
  }
}
