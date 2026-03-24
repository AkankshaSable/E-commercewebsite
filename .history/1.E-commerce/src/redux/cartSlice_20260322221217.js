import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({
  name:"cart",
  initialState:[],
  reducers:{
    AddItem:(state,action)=>{
      state.push(action.payload)
    },
    RemoveItem:(state,action)=>{
      state.filter(action,)
    }
  }
})

export const {AddItem}=cartSlice.actions
export default cartSlice.reducer