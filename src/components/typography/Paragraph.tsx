import type { FC, ReactNode } from 'react'

export const Paragraph: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <p className='font-medium text-base text-neutral-600 line-clamp-3'>
      {children}
    </p>
  )
}
