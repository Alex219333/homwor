import type { Request } from "express";

export type BodyRequest<T> = Request<Record<string, string>, unknown, T>;
