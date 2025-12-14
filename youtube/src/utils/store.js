 // Redux Toolkit se configureStore import kar rahe hain
// Ye store create karne ka simple aur recommended method hai
import { configureStore } from '@reduxjs/toolkit';

// appSlice ka reducer import kar rahe hain
// NOTE: Slice se hamesha reducer export hota hai (default export)
import appReducer from './appSlice';
import chatReducer from './chatSlice'

// Yaha hum Redux store create kar rahe hain
const store = configureStore({
  // reducer object me hum apne saare feature reducers add karte hain
  reducer: {
    // 'app' key ka matlab store me state.app banega
    // appReducer is slice ka actual reducer function hai
    app: appReducer,
    chat:chatReducer,
  },
});

// Store ko export kar rahe hain taaki hum Provider me use kar saken
export default store;
