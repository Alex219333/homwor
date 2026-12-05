import type { PostServiceContract } from "../../../services/post/post.types.js";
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
				const post = await service.createPost(req.body);
				res.status(201).json(post);
			} catch {
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},
	};
}
