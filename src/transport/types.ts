import type { Request } from "express";

// body може бути undefined (якщо клієнт не надіслав json) і містити не всі поля,
// тому в хендлерах його треба перевіряти
export type BodyRequest<T> = Request<
	Record<string, string>,
	unknown,
	Partial<T> | undefined
>;
