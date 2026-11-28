import { useGetPostsQuery } from "../api";

export default function PostList() {
    const { data: posts, isLoading, isError, refetch } = useGetPostsQuery();

    if (isLoading) {
        return <p>Завантажуємо пости...</p>;
    }

    if (isError) {
        return (
            <div>
                <p className="error">Не вдалося завантажити пости.</p>
                <button onClick={() => refetch()}>Спробувати ще раз</button>
            </div>
        );
    }

    if (!posts || posts.length === 0) {
        return <p>Постів поки немає.</p>;
    }

    return (
        <ul className="posts">
            {posts.map((post) => (
                <li key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                </li>
            ))}
        </ul>
    );
}
