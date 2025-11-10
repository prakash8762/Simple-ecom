import { createSlice } from "@reduxjs/toolkit";


let initialState = []
let cartslice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state,action){
            
            console.log(action);
            
            state.push(action.payload)
        },
        removeFromCart(state,action){
            return state.filter((item)=>item.id !== action.payload)
        }
    }
})

export let {addToCart,removeFromCart}=cartslice.actions

export default cartslice.reducer