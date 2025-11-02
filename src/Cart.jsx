import React,{useContext} from 'react'
import { globalVar } from './globelContext/ContextApi'

export default function Cart() {
    const {userData,setUserData} = useContext(globalVar)
  return (
    <h1>hi my data {userData.userName}</h1>
  )
}
