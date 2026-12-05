import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query/react";

export interface User {
    id: number;
    username: string;
    email: string;
}

export interface Post {
    id: number;
    title: string;
    content: string;
}

export interface LoginBody {
    email: string;
    password: string;
}

export interface RegisterBody {
    username: string;
    email: string;
    password: string;
}

const rawBaseQuery = fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    credentials: "include"
});

// на ці запити 401 означає "невірні дані", а не "протух access-токен"
const noRefreshUrls = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

// refresh-токен на бекенді одноразовий (ротується), тому паралельні 401
// мають чекати один спільний refresh, а не слати кожен свій
let refreshing: Promise<boolean> | null = null;

const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extra) => {
    let result = await rawBaseQuery(args, api, extra);

    const url = typeof args === "string" ? args : args.url;

    if (result.error?.status === 401 && !noRefreshUrls.includes(url)) {
        if (!refreshing) {
            refreshing = rawBaseQuery({ url: "/auth/refresh", method: "POST" }, api, extra)
                .then((r) => !r.error)
                .finally(() => {
                    refreshing = null;
                });
        }

        const refreshed = await refreshing;

        if (refreshed) {
            result = await rawBaseQuery(args, api, extra);
        }
    }

    return result;
};

export const api = createApi({
    reducerPath: "api",
    baseQuery,
    tagTypes: ["Me", "Posts"],
    endpoints: (builder) => ({
        getMe: builder.query<User, void>({
            query: () => "/auth/me",
            providesTags: ["Me"]
        }),

        login: builder.mutation<User, LoginBody>({
            query: (body) => ({ url: "/auth/login", method: "POST", body }),
            invalidatesTags: ["Me"]
        }),

        register: builder.mutation<User, RegisterBody>({
            query: (body) => ({ url: "/auth/register", method: "POST", body })
        }),

        logout: builder.mutation<{ message: string }, void>({
            query: () => ({ url: "/auth/logout", method: "POST" }),
            invalidatesTags: ["Me"]
        }),

        getPosts: builder.query<Post[], void>({
            query: () => "/posts",
            providesTags: ["Posts"]
        })
    })
});

export const {
    useGetMeQuery,
    useLoginMutation,
    useRegisterMutation,
    useLogoutMutation,
    useGetPostsQuery
} = api;
