import type { DataTableColumns } from 'naive-ui';
import { h } from 'vue';
import { storeToRefs } from 'pinia';
import { useAccountsStore } from '@/store/accounts';
import { AccountType, type AccountTableRow } from '@/models/accounts';
import ActionsBtns from '../UI/ActionsBtns.vue';
import LabelsInput from '../UI/LabelsInput.vue';
import PasswordInput from '../UI/PasswordInput.vue';
import LoginInput from '../UI/LoginInput.vue';
import TypeSelect from '../UI/TypeSelect.vue';

export default function useAccountsTable() {
    const store = useAccountsStore();
    const { accounts, savedAccounts } = storeToRefs(store);

    const columns: DataTableColumns<AccountTableRow> = [
        {
            title: 'Метки',
            key: 'labels',
            width: 350,
            render: (data) => {
                return h(LabelsInput, { accountData: data });
            },
        },
        {
            title: 'Тип записи',
            key: 'type',
            width: 150,
            render: (data) => {
                return h(TypeSelect, { accountData: data });
            },
        },
        {
            title: 'Логин',
            key: 'login',
            width: 300,
            render: (data) => {
                return h(LoginInput, { accountData: data });
            },
            colSpan: (data) => (data.type === AccountType.LOCAL ? 1 : 2),
        },
        {
            title: 'Пароль',
            key: 'password',

            render: (data) => {
                return h(PasswordInput, { accountData: data });
            },
        },
        {
            width: 50,
            align: 'right',
            key: 'actions',
            render: (data) => {
                return h(ActionsBtns, { rowId: data.id });
            },
        },
    ];

    return { columns, accounts, savedAccounts };
}
