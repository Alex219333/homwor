import type { Response } from "express";
import type {
	CreatePostBody,
	IdParams,
	PostsQuery,
} from "../../dto/requests.js";
import type { BodyRequest, ParamsRequest, QueryRequest } from "../../types.js";

export interface PostHandlerContract {
	getAll: (req: QueryRequest<PostsQuery>, res: Response) => Promise<void>;
	getById: (req: ParamsRequest<IdParams>, res: Response) => Promise<void>;
	createPost: (
		req: BodyRequest<CreatePostBody>,
		res: Response,
	) => Promise<void>;
}
