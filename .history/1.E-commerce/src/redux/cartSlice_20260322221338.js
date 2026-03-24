import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({
  name:"cart",
  initialState:[],
  reducers:{
    AddItem:(state,action)=>{
      state.push(action.payload)
    },
    RemoveItem:(state,action)=>{
      
      state.filter((item)=>(
        item.cart.id==action.payload
      ))
    }
  }
})

export const {AddItem}=cartSlice.actions
export default cartSlice.reducer