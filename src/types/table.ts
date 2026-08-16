import type { ReactNode } from 'react'

export interface ColumnConfig<T> {
  key: string
  header: string
  render: (item: T) => ReactNode
  className?: string
}
