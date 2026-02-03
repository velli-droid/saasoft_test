import type { DataTableColumns } from 'naive-ui';
import { h } from 'vue';
import { AccountType, type AccountItem } from '@/models';
import ActionsBtns from '../UI/ActionsBtns.vue';
import LabelsInput from '../UI/LabelsInput.vue';
import PasswordInput from '../UI/PasswordInput.vue';
import LoginInput from '../UI/LoginInput.vue';
import TypeSelect from '../UI/TypeSelect.vue';

export default function useAccountsTable() {
    const columns: DataTableColumns<AccountItem> = [
        {
            title: 'Метки',
            key: 'labels',
            render: (rowData) => {
                return h(LabelsInput, { labels: rowData.labels ?? '' });
            },
        },
        {
            title: 'Тип записи',
            key: 'type',
            render: (rowData) => {
                return h(TypeSelect, { activeType: rowData.type });
            },
        },
        {
            title: 'Логин',
            key: 'login',
            render: (rowData) => {
                return h(LoginInput, { login: rowData.login });
            },
            colSpan: (rowData) => (rowData.type === AccountType.LOCAL ? 1 : 2),
        },
        {
            title: 'Пароль',
            key: 'password',
            render: (rowData) => {
                return h(PasswordInput, { password: rowData.password });
            },
        },
        {
            title: 'Действия',
            width: 100,
            align: 'right',
            key: 'actions',
            render: (rowData) => {
                return h(ActionsBtns, { rowId: rowData.id });
            },
        },
    ];

    const data: AccountItem[] = [
        {
            id: 0,
            labels: '',
            type: AccountType.LOCAL,
            login: '',
            password: '',
        },
    ];

    return { columns, data };
}
