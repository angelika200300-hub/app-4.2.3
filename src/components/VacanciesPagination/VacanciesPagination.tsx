import { Group, Pagination } from '@mantine/core';
import '@mantine/core/styles.css';
import type { VacanciesPaginationProps } from '@/api/types';

export const VacanciesPagination = ({ total, page, onChange }: VacanciesPaginationProps) => {
    return (
        <Pagination.Root
            total={total}
            value={page}
            onChange={onChange}
            pt={24}
            pb={84}
        >
            <Group gap={5} justify='center'>
                <Pagination.First />
                <Pagination.Previous />
                <Pagination.Items />
                <Pagination.Next />
                <Pagination.Last />
            </Group>
        </Pagination.Root>
    );
};