import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import InputBox from "../input-box/InputBox";
import "./login-reset.css";

const LoginReset = () => {
    const basePath = process.env.REACT_APP_BASE_PATH || "";
    const location = useLocation();
    
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    // const [successMessage, setSuccessMessage] = useState("");
    
    // const [csrfToken, setCsrfToken] = useState("");
    // const [csrfParameterName, setCsrfParameterName] = useState("_csrf");

    // Получаем token из URL (если он есть)
    const queryParams = new URLSearchParams(location.search);
    const resetToken = queryParams.get("token");

    // useEffect(() => {
    //     fetch(`${basePath}/api/csrf`, { credentials: 'same-origin' })
    //         .then(r => r.json())
    //         .then(data => {
    //             setCsrfToken(data.token);
    //             setCsrfParameterName(data.parameterName);
    //         });
    // }, [basePath]);

    // useEffect(() => {
    //     // Проверка ошибок из URL
    //     const params = new URLSearchParams(location.search);
    //     if (params.has("error")) {
    //         setErrorMessage("Ошибка при смене пароля. Попробуйте снова.");
    //     }
    //     if (params.has("expired")) {
    //         setErrorMessage("Ссылка для сброса пароля устарела. Запросите новую.");
    //     }
    // }, [location]);

    // Проверка сложности пароля (как в Register.js)
    const passwordChecks = () => {
        const passwordMin = 6;
        let checks = "";
        
        if (password.length === 0) return checks;
        
        checks += (!/[A-Z]/.test(password) ? "\u{2022} пароль должен содержать заглавную букву\n" : "");
        checks += (!/[a-z]/.test(password) ? "\u{2022} пароль должен содержать строчную букву\n" : "");
        checks += (!/[0-9]/.test(password) ? "\u{2022} пароль должен содержать цифру\n" : "");
        checks += (!/[@$!%*?&]/.test(password) ? "\u{2022} пароль должен содержать специальный символ (@$!%*?&)\n" : "");
        checks += (password.length < passwordMin) ? `\u{2022} длина пароля должна быть не менее ${passwordMin} символов\n` : "";
        checks += (password.length !== 0 && (!/[A-Za-z0-9@$!%*?&]+$/.test(password)) ? "\u{2022} пароль должен содержать только латинские символы\n" : "");
        
        return checks;
    };

    // Проверка совпадения паролей
    const passwordsMatch = () => {
        if (confirmPassword.length === 0) return "";
        return password === confirmPassword ? "" : "\u{2022} пароли не совпадают";
    };

    // Общая проверка валидности формы
    const isFormValid = () => {
        return passwordChecks() === "" && 
               password === confirmPassword && 
               password.length > 0 && 
               confirmPassword.length > 0;
    };

    const handleBack = () => {
        window.history.back();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Здесь будет отправка формы на бэкенд
        console.log("Форма отправлена", { password, confirmPassword, resetToken });
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1 className="login-title">Смена пароля</h1>
                
                {errorMessage && (
                    <p className="error-message">{errorMessage}</p>
                )}
                
                {/* {successMessage && (
                    <p className="success-message">{successMessage}</p>
                )} */}
                
                <form
                    className="login-form"
                    method="POST"
                    // action={`${basePath}/client/reset-password`}
                    onSubmit={handleSubmit}
                >
                    {resetToken && (
                        <input type="hidden" name="token" value={resetToken} />
                    )}
                    
                    <InputBox
                        type="password"
                        name="password"
                        className="login-input"
                        placeholder="Новый пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        errorText={passwordChecks()}
                        required
                        autoComplete="new-password"
                    />
                    
                    <InputBox
                        type="password"
                        name="confirmPassword"
                        className="login-input"
                        placeholder="Повторите пароль"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        errorText={passwordsMatch()}
                        required
                        autoComplete="new-password"
                    />
                    
                    {/* <input type="hidden" name={csrfParameterName} value={csrfToken} /> */}
                    
                    <button 
                        type="submit" 
                        className="login-button"
                        disabled={!isFormValid()}
                    >
                        Сменить пароль
                    </button>
                </form>
                
                
            </div>
        </div>
    );
};

export default LoginReset;