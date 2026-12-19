import React from 'react'
import loading from './loading.gif'

function Spinner(){
    return (
      <div className='flex items-center justify-center'>
        <img className='my-4' src={loading} alt="loading" />
      </div>
    )
  }

export default Spinner
