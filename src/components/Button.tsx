import ArrowRight from '../assets/arrow-right.svg?react'

export const Button = ({ title }: { title: string }) => {
  return (
    <button className='flex justify-center items-center gap-1.5 px-0.5 w-fit text-indigo-700 rounded-lg border-4 border-transparent hover:text-indigo-800 disabled:text-neutral-400 focus:border-indigo-700/10'>
      <span className='font-medium text-base'>{title}</span>
      <ArrowRight className='w-5 h-5' />
    </button>
  )
}
