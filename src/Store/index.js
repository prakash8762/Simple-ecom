import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './slices/cart-slice'
let store=configureStore({
    reducer:{
        cart:cartReducer,
    

    }
})

export default store