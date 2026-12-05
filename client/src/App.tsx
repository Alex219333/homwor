import { useGetMeQuery, useLogoutMutation } from "./api";
import LoginForm from "./components/LoginForm";
import PostList from "./components/PostList";
import RegisterForm from "./components/RegisterForm";

export default function App() {
    const { data, isLoading, isError } = useGetMeQuery();
    const [logout, { isLoading: loggingOut }] = useLogoutMutation();

    // якщо getMe впав (401), в data може лишитись старий юзер, тому дивимось на isError
    const user = isError ? undefined : data;

    return (
        <div className="page">
            <header className="header">
                <h1>Форум</h1>

                {user && (
                    <div className="user-box">
                        <span>{user.email}</span>
                        <button onClick={() => logout()} disabled={loggingOut}>
                            Вийти
                        </button>
                    </div>
                )}
            </header>

            {isLoading && <p>Перевіряємо авторизацію...</p>}

            {!isLoading && !user && (
                <div className="forms">
                    <LoginForm />
                    <RegisterForm />
                </div>
            )}

            <section>
                <h2>Пости</h2>
                <PostList />
            </section>
        </div>
    );
}
