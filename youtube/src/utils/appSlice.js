 import { createSlice } from '@reduxjs/toolkit';

// Slice banate waqt hum is feature ka naam, initial state,
// aur reducers (functions) define karte hain
const appSlice = createSlice({
  // Slice ka unique name (kuch bhi rakh sakte ho)
  name: 'app',

  // Initial state: yaha hum default values set karte hain
  initialState: {
    // Sidebar shuru me open rahega
    open: true,
  },

  // Reducers: ye functions state ko update karte hain
  reducers: {
    // Sidebar ko toggle karne ka function
    toggleSliderbar: (state) => {
      // true → false  OR  false → true ho jayega
      state.open = !state.open;
    },
  },
});

// Actions ko export karte hain taaki components me use kar sake
export const { toggleSliderbar } = appSlice.actions;

// Reducer ko export karte hain store me add karne ke liye
export default appSlice.reducer;
