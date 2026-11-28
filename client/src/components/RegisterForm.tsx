import { useState } from "react";
import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { useRegisterMutation } from "../api";

interface RegisterValues {
    username: string;
    email: string;
    password: string;
}

export default function RegisterForm() {
    const [registerUser] = useRegisterMutation();
    const [done, setDone] = useState(false);

    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<RegisterValues>({
        mode: "onChange",
        defaultValues: { username: "", email: "", password: "" }
    });

    const onSubmit = async (values: RegisterValues) => {
        setDone(false);

        try {
            await registerUser(values).unwrap();
            reset(); // чистимо поля після успіху
            setDone(true);
        } catch (e) {
            const err = e as FetchBaseQueryError;

            // email вже є в базі - показуємо помилку прямо під полем email
            if (err.status === 409) {
                setError("email", { message: "Цей email уже зайнятий" }, { shouldFocus: true });
                return;
            }

            let message = "Не вдалося зареєструватись. Спробуйте ще раз.";

            if (err.status === "FETCH_ERROR") {
                message = "Немає зв'язку з сервером. Перевірте інтернет і спробуйте ще раз.";
            } else if (err.status === 422) {
                message = "Заповніть усі поля.";
            } else if (typeof err.status === "number" && err.status >= 500) {
                message = "Помилка на сервері. Спробуйте пізніше.";
            }

            setError("root", { message });
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2>Реєстрація</h2>

            <label>
                Ім'я
                <input
                    type="text"
                    autoComplete="username"
                    {...register("username", {
                        required: "Введіть ім'я",
                        minLength: { value: 2, message: "Мінімум 2 символи" }
                    })}
                />
            </label>
            {errors.username && <p className="error">{errors.username.message}</p>}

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
                    autoComplete="new-password"
                    {...register("password", {
                        required: "Введіть пароль",
                        minLength: { value: 6, message: "Пароль має бути не коротший за 6 символів" }
                    })}
                />
            </label>
            {errors.password && <p className="error">{errors.password.message}</p>}

            {errors.root && <p className="error root-error">{errors.root.message}</p>}
            {done && <p className="success">Акаунт створено. Тепер можна увійти.</p>}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Реєструємо..." : "Зареєструватись"}
            </button>
        </form>
    );
}
