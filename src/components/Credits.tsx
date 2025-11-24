import { Link } from './Link'

export const Credits = () => {
  return (
    <div className='credits' data-gfe-screenshot-exclude='true'>
      <span>
        <Link
          href='https://www.greatfrontend.com/projects?ref=challenges'
          title={'GreatFrontEnd Projects.'}
        />{' '}
        Built by{' '}
        <Link
          href='https://www.greatfrontend.com/projects/u/heyiamvika'
          title={'heyiamvika'}
        />
        .
      </span>
    </div>
  )
}
