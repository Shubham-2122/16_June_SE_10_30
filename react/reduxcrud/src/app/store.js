import { configureStore } from "@reduxjs/toolkit";
import  userSlice  from "../Slice/userSlice";
import { adminApi } from "../Slice/adminApi";
// import  adminSlice  from "../Slice/adminSlice";

export const store = configureStore({
    reducer :{
        users : userSlice,
        // admins : adminSlice
        [adminApi.reducerPath] : adminApi.reducer
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(adminApi.middleware)
})