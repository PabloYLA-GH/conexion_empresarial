import type { Company } from '@/data/companies';

export type DirectoryFilterValues = {
    query: string;
    category: string;
    location: string;
    sort: string;
};

export const initialDirectoryFilters: DirectoryFilterValues = {
    query: '',
    category: '',
    location: '',
    sort: '',
};

const collator = new Intl.Collator('es', { sensitivity: 'base' });

function normalize(value: string): string {
    return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('es');
}

export function filterCompanies(
    companies: Company[],
    filters: DirectoryFilterValues,
): Company[] {
    const query = normalize(filters.query.trim());

    return companies
        .filter((company) => {
            if (filters.category && company.category !== filters.category) {
                return false;
            }

            if (filters.location && company.location !== filters.location) {
                return false;
            }

            if (!query) {
                return true;
            }

            return normalize(
                [
                    company.name,
                    company.tagline,
                    company.description,
                    company.category,
                    company.location,
                    ...company.products,
                    company.collaboration.title,
                    company.collaboration.text,
                ].join(' '),
            ).includes(query);
        })
        .sort((a, b) => {
            if (filters.sort === 'Nombre A-Z') {
                return collator.compare(a.name, b.name);
            }

            if (filters.sort === 'Nombre Z-A') {
                return collator.compare(b.name, a.name);
            }

            return (
                Number(b.featured) - Number(a.featured) ||
                collator.compare(a.name, b.name)
            );
        });
}
