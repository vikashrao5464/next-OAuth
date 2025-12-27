import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import {signIn} from '@/app/actions/sign-in'
import {signOut} from '@/app/actions/sign-out'

const HeaderPage = () => {
  return (
    <div className='grid grid-cols-3 h-14 items-center'>
      <div className=' justify-start'>
        <h1 className='font-bold text-xl flex'>Discuss</h1>
      </div>
      <div className='flex justify-center'>
        <Input type="text" placeholder='search post ...'></Input>
      </div>
      <div className='flex justify-end gap-3'>
        <form action={signIn}>
          <Button variant={'outline'}>SignIn</Button>
        </form>
        
        <Button>SignOut</Button>
      </div>
    </div>
  )
}

export default HeaderPage
