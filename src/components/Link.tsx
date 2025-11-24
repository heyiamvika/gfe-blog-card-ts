export const Link = ({ href, title }: { href: string; title: string }) => {
  return (
    <a href={href} target='_blank'>
      {title}
    </a>
  )
}
