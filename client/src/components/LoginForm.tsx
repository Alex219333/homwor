import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { useLoginMutation } from "../api";

interface LoginValues {
    email: string;
    password: string;
}

export default function LoginForm() {
    const [login] = useLoginMutation();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<LoginValues>({
        mode: "onChange",
        defaultValues: { email: "", password: "" }
    });

    const onSubmit = async (values: LoginValues) => {
        try {
            await login(values).unwrap();
            // далі getMe сам перезапитається (тег Me), і в App з'явиться email
        } catch (e) {
            const err = e as FetchBaseQueryError;
            let message = "Не вдалося увійти. Спробуйте ще раз.";

            if (err.status === "FETCH_ERROR") {
                message = "Немає зв'язку з сервером. Перевірте інтернет і спробуйте ще раз.";
            } else if (err.status === 401) {
                message = "Невірний email або пароль.";
            } else if (err.status === 422) {
                message = "Заповніть email і пароль.";
            } else if (typeof err.status === "number" && err.status >= 500) {
                message = "Помилка на сервері. Спробуйте пізніше.";
            }

            setError("root", { message });
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2>Вхід</h2>

            <label>
                Email
                <input
                    type="email"
                    autoComplete="email"
                    {...register("email", {
                        required: "Введіть email",
                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Некоректний email" }
                    })}
                />
            </label>
            {errors.email && <p className="error">{errors.email.message}</p>}

            <label>
                Пароль
                <input
                    type="password"
                    autoComplete="current-password"
                    {...register("password", {
                        required: "Введіть пароль",
                        minLength: { value: 6, message: "Пароль має бути не коротший за 6 символів" }
                    })}
                />
            </label>
            {errors.password && <p className="error">{errors.password.message}</p>}

            {errors.root && <p className="error root-error">{errors.root.message}</p>}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Входимо..." : "Увійти"}
            </button>
        </form>
    );
}
