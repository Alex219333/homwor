import type { Request, Response } from "express";
import type { CreateCategoryBody } from "../../dto/requests.js";
import type { BodyRequest } from "../../types.js";

export interface CategoryHandlerContract {
	getAll: (req: Request, res: Response) => Promise<void>;
	createCategory: (
		req: BodyRequest<CreateCategoryBody>,
		res: Response,
	) => Promise<void>;
}
