import React from 'react'

function Header(props) {
  console.log(props)

  const logOutUser = () => {
    localStorage. removeItem('loggedInUser' , ' ')
    props.changeUser(null)
    //window.location.reload()
  }

  return (
    <div className='flex items-end justify-between'>
      <h1>
        Hi its username
      </h1>
      <button onClick={logOutUser} className='bg-red-600 rounded-xl py-1 px-3'>
        Log out
      </button>
    </div>
  )
}

export default Header
