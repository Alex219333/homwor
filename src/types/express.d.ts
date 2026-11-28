// requireAuth кладе id користувача в res.locals, тут описуємо його тип.
// export {} потрібен, щоб файл був модулем і declare global працював.
export {};

declare global {
	namespace Express {
		interface Locals {
			userId?: number;
		}
	}
}
