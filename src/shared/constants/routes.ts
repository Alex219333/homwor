export const ROUTES = {
	AUTH: "/auth",
	POSTS: "/posts",
	CATEGORIES: "/categories",
} as const;

export const AUTH_ROUTES = {
	REGISTER: "/register",
	LOGIN: "/login",
	REFRESH: "/refresh",
	LOGOUT: "/logout",
	ME: "/me",
} as const;

export const POST_ROUTES = {
	ROOT: "/",
	BY_ID: "/:id",
} as const;

export const CATEGORY_ROUTES = {
	ROOT: "/",
} as const;
