import type { AccountLabel } from '@/models/accounts';

export default function parseLabels(str: string): AccountLabel[] {
    return str
        .split(';')
        .map((i) => i.trim())
        .filter(Boolean)
        .map((i) => ({ text: i }));
}
