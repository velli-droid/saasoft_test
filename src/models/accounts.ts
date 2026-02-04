export type Account = {
    id: string;
    labels: AccountLabel[];
    type: AccountType;
    login: string;
    password: string | null;
    errors?: ValidationErrors | null;
};

export type ValidationErrors = {
    login?: string;
    password?: string;
};

export type AccountTableRow = Account & {
    labels?: string;
};

export type AccountLabel = {
    text: string;
};

export enum AccountType {
    LDAP = 'LDAP',
    LOCAL = 'LOCAL',
}
