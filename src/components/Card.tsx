import cardImage from '../assets/card-image.jpg'
import { Badge } from './Badge'
import { Button } from './Button'
import { Paragraph } from './typography/Paragraph'
import { Title } from './typography/Title'

export const Card = () => {
  return (
    <div className='w-[340px] flex flex-col bg-white rounded-lg overflow-hidden'>
      <img
        className='self-stretch h-72 object-cover'
        src={cardImage}
        alt='Image of a aesthetic living room'
      />
      <div className='flex flex-col gap-3 self-stretch px-4 py-6'>
        <div className='flex flex-col gap-2 self-stretch'>
          <Badge content='Interior' />
          <Title text='Top 5 Living Room Inspirations' />
        </div>
        <div className='flex flex-col gap-6 self-stretch'>
          <Paragraph>
            Curated vibrants colors for your living, make it pop & calm in the
            same time.
          </Paragraph>
          <Button title='Read more' />
        </div>
      </div>
    </div>
  )
}
