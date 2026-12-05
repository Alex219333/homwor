import type { PostServiceContract } from "../../../services/post/post.types.js";
import { POST_ERRORS } from "../../../shared/constants/errors.js";
import type { PostHandlerContract } from "./post.types.js";

export function createPostHandler(
	service: PostServiceContract,
): PostHandlerContract {
	return {
		async getAll(req, res) {
			try {
				const posts = await service.getAll(req.query);
				res.status(200).json(posts);
			} catch {
				res.status(500).json({ message: "Internal Server Error!" });
			}
		},

		async getById(req, res) {
			try {
				const post = await service.getById(req.params.id);
				res.status(200).json(post);
			} catch (error) {
				if (
					error instanceof Error &&
					error.message === POST_ERRORS.POST_NOT_FOUND
				) {
					res.status(404).json({ message: "Post not found!" });
					return;
				}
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
