import {createSlice} from "@reduxjs/toolkit"

const productSlice = createSlice({
    name:'productSlice',
    initialState:{
        products: JSON.parse(localStorage.getItem('products')) || [],
        error: null,
        loading: false,
        searchText:'',
        

    },
    reducers:{
        addProduct:(state,action)=>{
            state.products.push(action.payload);
            localStorage.setItem('products',JSON.stringify(state.products))
        },
        editProduct:(state,action)=>{
            const productIndex= state.products.findIndex((pr) => pr.id === action.payload.id);
            if (productIndex !== -1){
               state.products[productIndex] = action.payload;
               localStorage.setItem('products',JSON.stringify(state.products))

            }
        },

        deleteProduct:(state,action)=>{
            const productIndex= state.products.findIndex((pr) => pr.id === action.payload.id);
            if (productIndex !== -1){
               state.products.splice(productIndex,1)
               localStorage.setItem('products',JSON.stringify(state.products))

            }
            
        },
        searchText:(state,action)=>{
            state.searchText = action.payload 

        }


        
    }

});

export const {addProduct, deleteProduct,editProduct,searchText} = productSlice.actions;
export default productSlice.reducer;