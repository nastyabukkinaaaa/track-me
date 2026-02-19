export const passwordChecks = (password) => {
        const passwordMin = 6;
        return ""
            + (!/[A-Z]/.test(password) ? "\u{2022} пароль должен содержать заглавную букву\n" : "")
            + (!/[a-z]/.test(password) ? "\u{2022} пароль должен содержать строчную букву\n" : "")
            + (!/[0-9]/.test(password) ? "\u{2022} пароль должен содержать цифру\n" : "")
            + (!/[@$!%*?&]/.test(password) ? "\u{2022} пароль должен содержать специальный символ (@$!%*?&)\n" : "")
            + ((password.length < passwordMin) ? `\u{2022} длина пароля должна быть не менее ${passwordMin} символов\n` : "")
            + (password.length !== 0 && (!/[A-Za-z0-9@$!%*?&]+$/.test(password)) ? "\u{2022} пароль должен содержать только латинские символы\n" : "");
}