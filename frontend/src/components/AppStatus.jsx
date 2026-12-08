import { OctagonExclamationPoint } from 'lucide-react'
import 'react'

function AppStatus() {
  return (
    <div className='flex w-full justify-center gap-x-2 bg-red-200 py-2'> <OctagonExclamationPoint className='text-red-600'/> <span>This site is in development.So page may break.</span></div>
  )
}

export default AppStatus