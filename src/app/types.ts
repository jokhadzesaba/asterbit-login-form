export type LoginForm = {
  email: string;
  password: string;
};

export type SubmittedPayload = {
  email: string;
  password: string;
  submittedAt: string|number;
};

export type SubmissionStatus = 'error' | 'submitting' | 'success' | 'idle'