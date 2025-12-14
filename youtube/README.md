Redux Toolkit
Redux ek central storage system hai jisme aap apne app ka data (state) ek hi jagah store kar sakte ho, aur app ke sabhi components us data ko easily use kar sakte hain.

🎯 Simple Example

Imagine tumhare app me user ka name, cart items, dark mode sab data kahi na kahi chahiye.

Without Redux:
→ Har jagah props bhejne padenge
→ Code complicated ho jayega

With Redux:
→ Ek central store banega
→ Sab components wahi se data le sakte hain
→ Easy and clean


Redux ke Main Parts
✔ Store — jaha data rehta hai
✔ Actions — kya change karna hai (like: ADD, REMOVE, LOGIN)
✔ Reducers — data kaise change hoga
✔ Dispatch — action ko reducer tak bhejna
✔ Subscribers — jo components data use kar rahe hain

command 
npm i @ @reduxjs/toolkit react-redux 

Redux Structure
1 Folder create like utils | redux etc name

2 file create store.js name | etc name
import { configureStore } from '@reduxjs/toolkit';
configureStore()=>  Redux Toolkit ka function hai jo store banata hai.
Iska use karke store banana easy, fast aur optimized ho jata hai.

Store Create Karna =>
const store = configureStore({
    reducer: {

    }
})
Yaha hum Redux store banate hain.   

🔥 reducer: {}

Ye ek object hai jisme hum sare slices ka reducer add karte hain.

Example:
reducer: {
   user: userSlice.reducer,
   todo: todoSlice.reducer
}

       ||

       // Redux Toolkit se configureStore import kar rahe hain
// Ye store create karne ka simple aur recommended method hai
import { configureStore } from '@reduxjs/toolkit';

// appSlice ka reducer import kar rahe hain
// NOTE: Slice se hamesha reducer export hota hai (default export)
import appReducer from './appSlice';

// Yaha hum Redux store create kar rahe hain
const store = configureStore({
  // reducer object me hum apne saare feature reducers add karte hain
  reducer: {
    // 'app' key ka matlab store me state.app banega
    // appReducer is slice ka actual reducer function hai
    app: appReducer,
  },
});

// Store ko export kar rahe hain taaki hum Provider me use kar saken
export default store;



3 appSlice name se file bna te hai | or kuch name se bhi bna sakte hai

import  {createSlice} from '@reduxjs/toolkit'

const appSlice = createSlice({
    // ye ham name de rahe hai iska app | or kuch bhi de sakte ho ham isname se ise call karenge 
    name:'app',
    // yaha per value likhe te hai i means data dalte kiya hai jaise ham useState mai likh te  hai 
    initialState:{
        // ye data | value hai inital mai true hogi but button per click karne per false ho jayngi
       open : true,
    },
    // yha per ham actions bna te hai data ya value ka 
    //  base ise mai do perameter hote hai ak to state ho ta hai dusra action hota hai 
    //action ham jab laga te hai jab koi balue recive | valuue lai rahe hote hai
    reducers:{
        // ye fuction hota hai toggle karne ke liye
       toggleSliderbar:(state)=>{
        // ye fuctionlity hai click karne per true or false ho jayngi
         state.open = !state.open
       }
    }
})

// isko ham bhej rahe hai fuction and value ko appSlice.actions ke throw
export const {toggleSliderbar} = appSlice.actions;

// ise component co bhej rahe hai reducer ke sath
export default appSlice.reducer;

            ||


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

4 main.js file main file mai ham app ko rap karte hai 

import {Provider} from 'react-redux'

ise use kar te hai 
<Provider store={store}>
    <App />
 </Provider>


5 Dispatch  ise ham value ko kise bhi components mai update kar sakte hai 

Dispatch = Redux me koi action chalane ka command
Matlab tum Redux ko bol rahe ho:

"Hey Redux, ye action chalao aur state update kar do!"
import { useDispatch} from 'react-redux'
const dispatch = useDispatch();
// yha per ham use fuction ko call kar rahe jo hamne appSlice mai bnya tha appSlice ke under Reducer ke under
        dispatch(toggleSliderbar())

6 useSelector
import { useSelector } from 'react-redux';

 // ham value ku lai aate hai isme jo open mai di thi ye value appSlice ke under initialSate hoti hai usme date hai
 store name hai file ka  app ye name hota hai or open value hai 
    const open = useSelector((store)=>store.app.open)