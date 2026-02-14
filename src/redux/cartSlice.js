import {createSlice} from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name:'cartSlice',
    initialState:{
        cartItems: JSON.parse(localStorage.getItem('cartItems')) || [],
        error:null,
        loading:false
    },
    reducers:{
        addToCart:(state,action)=>{

            const itemIndex = state.cartItems.findIndex((item) => item.id == action.payload.id);
            if(itemIndex !== -1){
                state.cartItems[itemIndex].quantity++;
            }
            else{
                state.cartItems.push({...action.payload, quantity:1});
            }
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
            

        },
        removeCartItems:(state,action)=>{
            const itemIndex = state.cartItems.findIndex((item) => item.id == action.payload.id);
             if(itemIndex !== -1){
            state.cartItems.splice(itemIndex,1);
            localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
            }
           
     
        }
    }

});

export const {addToCart,removeCartItems} = cartSlice.actions;
export default cartSlice.reducer;