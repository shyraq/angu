import { HttpErrorResponse } from '@angular/common/http';

export function apiError(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    const message = (err.error as { message?: string } | null)?.message;
    if (message) {
      return message;
    }
    if (err.status === 0) {
      return 'Server is not available';
    }
    if (err.status === 403) {
      return 'Access denied';
    }
    return `Request failed (${err.status})`;
  }
  return 'Unexpected error';
}
