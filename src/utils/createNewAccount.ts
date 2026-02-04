import { v4 as uuidv4 } from 'uuid';
import { AccountType, type Account } from '@/models/accounts';

export default function createNewAccount(): Account {
    return {
        id: uuidv4(),
        labels: [],
        type: AccountType.LDAP,
        login: '',
        password: null,
        errors: {},
    };
}
