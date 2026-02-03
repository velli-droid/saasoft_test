export interface AccountItem {
    id: number;
    labels?: string;
    type: AccountType;
    login: string;
    password: string | null;
}

export enum AccountType {
    LDAP = 'LDAP',
    LOCAL = 'LOCAL',
}
