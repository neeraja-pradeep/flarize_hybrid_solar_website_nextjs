export type ApiErrorCode =
  | 'network'
  | 'unauthorized'
  | 'forbidden'
  | 'notFound'
  | 'validation'
  | 'server'
  | 'unknown';

const STATUS_TO_CODE: Record<number, ApiErrorCode> = {
  401: 'unauthorized',
  403: 'forbidden',
  404: 'notFound',
  422: 'validation',
};

export class ApiError extends Error {
  constructor(
    readonly code: ApiErrorCode,
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  /** The single place HTTP status codes are mapped to error codes. */
  static fromResponse(res: Response): ApiError {
    const code = STATUS_TO_CODE[res.status] ?? (res.status >= 500 ? 'server' : 'unknown');
    return new ApiError(code, res.statusText, res.status);
  }
}
