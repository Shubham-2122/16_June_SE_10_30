import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminApi = createApi({

    reducerPath : "adminApi",
    
    baseQuery : fetchBaseQuery({
        baseUrl :"http://localhost:3000/"
    }),

    tagTypes: ["Admin"],

    // endpoint
    endpoints : (builder)=> ({
        getAdmin : builder.query({
            query : ()=> "admin",
            providesTags: ["Admin"]
        }),
        createAdmin: builder.mutation({
            query: (data) => ({
                url: "admin",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["Admin"]
        })
    })

})

export const {useGetAdminQuery,useCreateAdminMutation} = adminApi;