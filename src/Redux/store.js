import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./slice/counterSlice";

export const store=configureStore({//import from redux toolkit
    reducer:{
        counterReducer:counterSlice
    }
})