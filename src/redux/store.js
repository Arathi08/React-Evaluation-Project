import {configureStore} from "@reduxjs/toolkit"
import useReducer from "./userSlice";
import cartReducer from "./cartSlice";
import productReducer from "./productSlice";


const store = configureStore({
    reducer:{
        cartState:cartReducer,
        userState:useReducer, 
        productState:productReducer,
    }
});
export default store;