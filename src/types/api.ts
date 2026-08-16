export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
  timestamp: string
}

export interface PageResponse<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

export interface FieldError {
  field: string
  message: string
}

export interface ApiErrorShape {
  success: false
  message: string
  status: number
  path: string
  timestamp: string
  fieldErrors?: FieldError[]
}

/** Thrown by the api client for any non-2xx response; carries the parsed error body. */
export class ApiError extends Error {
  status: number
  fieldErrors?: FieldError[]

  constructor(shape: ApiErrorShape) {
    super(shape.message)
    this.name = 'ApiError'
    this.status = shape.status
    this.fieldErrors = shape.fieldErrors
  }
}
