import type { PostServiceContract } from "../../../services/post/post.types.js";
import { isNonEmptyString } from "../../utils/validation.js";
import type { PostHandlerContract } from "./post.types.js";

export function createPostHandler(
	service: PostServiceContract,
): PostHandlerContract {
	return {
		async getAll(_req, res) {
			try {
				const posts = await service.getAll();
				res.status(200).json(posts);
			} catch {
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async createPost(req, res) {
			try {
				const { title, content } = req.body ?? {};

				if (!isNonEmptyString(title) || !isNonEmptyString(content)) {
					res.status(422).json({ message: "Validation Error!" });
					return;
				}

				const post = await service.createPost({ title, content });
				res.status(201).json(post);
			} catch {
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},
	};
}
