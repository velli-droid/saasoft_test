import {
    AccountType,
    type Account,
    type ValidationErrors,
} from '@/models/accounts';

export default function validateAccount(
    account: Account,
): ValidationErrors | null {
    const errors: ValidationErrors = {};

    if (!account.login) {
        errors.login = 'Логин обязателен';
    }

    if (account.type === AccountType.LOCAL) {
        if (!account.password) {
            errors.password = 'Пароль обязателен';
        }
    }

    return !Object.values(errors).length ? null : errors;
}
