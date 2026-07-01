import React from 'react'
import { useState } from 'react';

function Login({handleLogin}) {

const [email, setemail] = useState('');
const [password, setpassword] = useState('');

function submitHandler(e) {
  e.preventDefault()
  console.log(email)
  handleLogin(email, password)
  setemail('')
  setpassword('')
}


  return (
    <>
    <div className='flex h-screen w-screen items-center justify-center'> 
      <div className='border-2 border-red-600 rounded-lg'>
        <form onSubmit={(e) => {
          submitHandler(e)
        }}className='flex flex-col items-center justify-center gap-3 py-50 px-20'>
          <input 
          value = {email}
          onChange={(e) =>{
            setemail(e.target.value)
          }
          }
          required 
          className='border-2 border-green-300 rounded-full text-xl py-2 px-5' type="email" placeholder='Enter your Email' />
          <input 
          value = {password}
          onChange={(e) =>{
            setpassword(e.target.value)
          }
          }
          required 
          className='border-2 border-green-300 rounded-full text-xl py-2 px-5' type="password" placeholder='Enter your Password' />
          <button className='border-2 border-green-300 rounded-full py-1 px-2' type='submit'>Login</button>
        </form>
      </div>
    </div>
    </>
  )
}

export default Login
