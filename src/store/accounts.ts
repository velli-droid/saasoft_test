import { ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { type Account } from '@/models/accounts';
import validateAccount from '@/utils/validateAccount';
import createNewAccount from '@/utils/createNewAccount';

export const useAccountsStore = defineStore(
    'accounts',
    () => {
        const accounts = ref<Account[]>([]);
        const savedAccounts = ref<Account[]>([]);

        watch(
            accounts,
            (newAccounts) => {
                savedAccounts.value = newAccounts.filter(
                    (i) => i.errors === null,
                );
            },
            { deep: true, immediate: true },
        );

        function addAccount() {
            const newAccount = createNewAccount();
            accounts.value = [...accounts.value, newAccount];
        }

        function updateAccount(id: string, updatedAccount: Account) {
            const accountIndex = accounts.value.findIndex((i) => i.id === id);

            if (accountIndex === -1) return;

            const accountErrors = validateAccount(updatedAccount);

            accounts.value[accountIndex] = {
                ...updatedAccount,
                errors: accountErrors,
            };
        }

        function deleteAccount(id: string) {
            accounts.value = accounts.value.filter((i) => i.id !== id);
        }

        return {
            accounts,
            savedAccounts,
            addAccount,
            updateAccount,
            deleteAccount,
        };
    },
    {
        persist: {
            storage: localStorage,
            key: 'saved-accounts',
            pick: ['savedAccounts'],
        },
    },
);
