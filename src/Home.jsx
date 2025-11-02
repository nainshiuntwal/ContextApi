import React, { useContext, useState } from 'react'
import { globalVar } from './globelContext/ContextApi'

export default function Home() {
    const {count, setCount, userData} = useContext(globalVar);
    // console.log(count)
  return (
    <div>
      Hello context Api My count:{count}
    </div>
  )
}
