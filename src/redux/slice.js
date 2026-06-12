import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}


export const addToCartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItems : state => {
        state.value += 1
    },
    removeItems : state => {
       state.value>0 ? state.value -= 1 : null
    },
    removeAllItems : state => {
        state.value = 0
    },
     
  }
})

// Action creators are generated for each case reducer function
export const { addItems ,removeItems,removeAllItems} = addToCartSlice.actions

export default addToCartSlice.reducer