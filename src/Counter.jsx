import React, { useState } from 'react'
import { Button } from 'react-bootstrap' 
import { useDispatch, useSelector } from 'react-redux'
import { decrement, handleByIncrement, increment } from './Redux/slice/counterSlice'
import { reset } from './Redux/slice/counterSlice'
function Counter() {

    const count=useSelector((state)=>state.counterReducer.count)
    const dispatch=useDispatch()

    const [amount,setAmount]=useState("")
    console.log(amount);
    
    const incrementByAmount=()=>{
      if(amount==""){
        alert("please fill missing fields")
      }else{
        dispatch(handleByIncrement(Number(amount)))
        setAmount("")
      }
    }
  return (
    <div>
      <div className="container border rounded" style={{ marginTop: "200px" }}>
        <div className="text-center">
          <h1 className='text-black fw-bolder'>Counter-Application</h1>
          <h1 className='mt-5 '>{count}</h1>
        </div>
        <div className='text-center m-3 p-4'>
          <Button variant="primary m-2" onClick={()=>dispatch(increment())}>Increment</Button>
          <Button variant="secondary m-2" onClick={()=>dispatch(reset())}>reset</Button>
          <Button variant="success m-2"  onClick={()=>dispatch(decrement())}>Decrement</Button>
        </div>

        <div className='d-flex mt-5 p-3'>
            <input type="text" className='form-control' placeholder='enter amount' value={amount || ""} onChange={e=>setAmount(e.target.value)}/>
            <Button className='btn btn-primary m-2'onClick={incrementByAmount} >Increment By Amount</Button>
        </div>
      </div>
    </div>
  )
}

export default Counter
