export const Badge = ({ content }: { content: string }) => {
  return (
    <div className='flex items-center bg-green-50 px-2 py-0.5 rounded-full border border-solid border-green-200 w-fit'>
      <span className='font-normal text-sm text-center text-green-700'>
        {content}
      </span>
    </div>
  )
}
