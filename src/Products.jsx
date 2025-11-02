import React,{useContext} from 'react'
import { globalVar } from './globelContext/ContextApi'

export default function Products() {
    const {userData}= useContext(globalVar)
// console.log(userData)
  return (
//     <div>
//   <h3>Hi User Data:</h3>
//   <p>User Name: {userData.userName}</p>
//   <p>Employee ID: {userData.empId}</p>
// </div>
//! if you want to see whole object
<div>
  hi user data: {JSON.stringify(userData)}
</div>


  )
}
