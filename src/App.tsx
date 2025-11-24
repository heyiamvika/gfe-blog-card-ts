import { Card, Credits } from './components'

function App() {
  return (
    <div className='bg-gradient-to-b from-[#f9fafb] to-[#d2d6db] w-full h-screen flex flex-col items-center pt-[120px] overflow-y-scroll'>
      <Card />
      <Credits />
    </div>
  )
}

export default App
