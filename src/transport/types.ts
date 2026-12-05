import type { Request } from "express";

export type BodyRequest<T> = Request<Record<string, string>, unknown, T>;

export type ParamsRequest<T> = Request<T>;

export type QueryRequest<T> = Request<
	Record<string, string>,
	unknown,
	unknown,
	T
>;
