import { createSlice } from "@reduxjs/toolkit"

const GroceryListSlice = createSlice({
    name:"GroceryListSlice",
    initialState: {
        darkMode:false,
        username:"Brandon",
        groceryList: ["Kakor","Äpplen"]
    },

    reducers: {
        //Action.type: reducer dvs state+action = nytt state
        toggleMode: (state,action) => { state.darkMode = !state.darkMode },
        setUsername: (state, action) => {state.username = action.payload},
        addItem: (state,action) => { state.groceryList = [...state.groceryList, action.payload]}
    }
})

export const {toggleMode, setUsername} = GroceryListSlice.actions

export default GroceryListSlice.reducer