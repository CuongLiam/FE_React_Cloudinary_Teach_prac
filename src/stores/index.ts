import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { userAction, userReducer } from "./slices/user.slice";


const RootReducer = combineReducers({
    user: userReducer
})

export type StoreType = ReturnType<typeof RootReducer>

export const store = configureStore({
    reducer: RootReducer
})


store.dispatch(userAction.fetchUserData())