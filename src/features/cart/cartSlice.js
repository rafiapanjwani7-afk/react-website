import { createSlice } from '@reduxjs/toolkit';

const initialItems = JSON.parse(localStorage.getItem('cartItems')) || [];

let initialQuantity = 0;
let initialAmount = 0;
initialItems.forEach((item) => {
  initialQuantity += item.quantity;
  initialAmount += item.quantity * item.price;
});

const initialState = {
  items: initialItems,
  totalQuantity: initialQuantity,
  totalAmount: initialAmount,
};

const calculateTotals = (state) => {
  let quantity = 0;
  let amount = 0;
  state.items.forEach((item) => {
    quantity += item.quantity;
    amount += item.quantity * item.price;
  });
  state.totalQuantity = quantity;
  state.totalAmount = amount;
  localStorage.setItem('cartItems', JSON.stringify(state.items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(
        (item) => item.id === newItem.id && item.selectedSize === newItem.selectedSize
      );

      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: newItem.quantity || 1,
        });
      } else {
        existingItem.quantity += newItem.quantity || 1;
      }
      calculateTotals(state);
    },
    removeFromCart: (state, action) => {
      const { id, selectedSize } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.id === id && item.selectedSize === selectedSize)
      );
      calculateTotals(state);
    },
    increaseQuantity: (state, action) => {
      const { id, selectedSize } = action.payload;
      const existingItem = state.items.find(
        (item) => item.id === id && item.selectedSize === selectedSize
      );
      if (existingItem) {
        existingItem.quantity++;
      }
      calculateTotals(state);
    },
    decreaseQuantity: (state, action) => {
      const { id, selectedSize } = action.payload;
      const existingItem = state.items.find(
        (item) => item.id === id && item.selectedSize === selectedSize
      );
      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity--;
        } else {
          state.items = state.items.filter(
            (item) => !(item.id === id && item.selectedSize === selectedSize)
          );
        }
      }
      calculateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      calculateTotals(state);
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
