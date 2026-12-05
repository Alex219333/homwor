import type { PostRepositoryContract } from "../../domain/post/repository.js";
import { POST_ERRORS } from "../../shared/constants/errors.js";
import type { PostServiceContract } from "./post.types.js";

const DEFAULT_LIMIT = 10;

export function createPostService(
	repository: PostRepositoryContract,
): PostServiceContract {
	return {
		async getAll({ search, page, limit }) {
			let posts = await repository.getAll();

			if (search !== undefined) {
				const term = search.toLowerCase();

				posts = posts.filter(
					(post) =>
						post.title.toLowerCase().includes(term) ||
						post.content.toLowerCase().includes(term),
				);
			}

			if (page !== undefined || limit !== undefined) {
				const size = limit ?? DEFAULT_LIMIT;
				const start = ((page ?? 1) - 1) * size;

				posts = posts.slice(start, start + size);
			}

			return posts;
		},

		async getById(id) {
			const post = await repository.getById(id);

			if (!post) {
				throw new Error(POST_ERRORS.POST_NOT_FOUND);
			}

			return post;
		},

		async createPost(data) {
			return repository.createPost({
				title: data.title.trim(),
				content: data.content.trim(),
			});
		},
	};
}
