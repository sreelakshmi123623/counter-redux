import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name:'counter',
    initialState:{
        count:0
    },
    reducers:{
      increment:(state)=>{
        state.count+=1
      },
         decrement:(state)=>{
            if (state.count > 0) {
                state.count -= 1;
            }
        },
        reset:(state)=>{
            state.count =0
        },
        handleByIncrement:(state,action)=>{//state have the current value,action for the the input that enters
            state.count+= action.payload//action.payload to take the input number when the button click
        }
    }
})
export const{increment,decrement,reset,handleByIncrement}=counterSlice.actions//reducer
export default counterSlice.reducer//updated in store