import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import React from 'react'
import { afterEach, vi } from 'vitest'
import type { ImageProps } from 'next/image'

afterEach(() => {
  cleanup()
})

// Mock next/image
vi.mock('next/image', () => ({
  __esModule: true,
  default: (props: ImageProps) => {
    // Convert boolean props to strings
    const modifiedProps = {
      ...props,
      fill: props.fill?.toString(),
      priority: props.priority?.toString(),
    }
    return React.createElement('img', {
      ...modifiedProps,
      alt: modifiedProps.alt || '',
    })
  },
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: vi.fn(),
      replace: vi.fn(),
      prefetch: vi.fn(),
    }
  },
  useSearchParams() {
    return {
      get: vi.fn(),
    }
  },
}))
