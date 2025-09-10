import { configureStore } from "@reduxjs/toolkit"
import GroceryListSlice from "./GroceryListSlice";

const store = configureStore({
    reducer: {
        groceryList:GroceryListSlice
    }
})

export default store;