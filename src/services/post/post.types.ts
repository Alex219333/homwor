import type { Post } from "../../domain/post/entity.js";
import type { NewPost } from "../../domain/post/repository.js";

export interface PostFilters {
	search?: string | undefined;
	page?: number | undefined;
	limit?: number | undefined;
}

export interface PostServiceContract {
	getAll: (filters: PostFilters) => Promise<Post[]>;
	getById: (id: number) => Promise<Post>;
	createPost: (data: NewPost) => Promise<Post>;
}
