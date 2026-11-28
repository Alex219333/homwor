import type { Request, Response } from "express";
import type { CreatePostBody } from "../../dto/requests.js";
import type { BodyRequest } from "../../types.js";

export interface PostHandlerContract {
	getAll: (req: Request, res: Response) => Promise<void>;
	createPost: (
		req: BodyRequest<CreatePostBody>,
		res: Response,
	) => Promise<void>;
}
