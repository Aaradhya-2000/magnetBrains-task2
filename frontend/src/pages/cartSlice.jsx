import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({ 
  name: "cart", 
  initialState:{
    items: [],
  },
  reducers:{ 
    addToCart:(state, action)=>{ 
      const data = state.items.filter((item)=> item.id === action.payload.id) 
      if(data.length >=1 ){ 
        alert("Item already in cart") 
      } else{ 
        state.items.push(action.payload)
      } 
    },
    proIncrement:(state, action)=>{
        for(let i=0; i<state.items.length;i++){
            if(state.items[i].id === action.payload.id){
                state.items[i].qnty ++;
            }   
      } 
     },
        proDecrement:(state, action)=>{
        for(let i=0; i<state.items.length;i++){
            if(state.items[i].id === action.payload.id){
                if(state.items[i].qnty <= 1){
                    alert("Quantity cannot be less than 1")
                }
                else{
                    state.items[i].qnty --;
                }
            }
        }
    }
  } 
}) 
export const {addToCart,proIncrement,proDecrement} =CartSlice.actions;
export default CartSlice.reducer;