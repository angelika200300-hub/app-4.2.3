import { Card, Skeleton, Flex, Box } from '@mantine/core';

export const VacanciesSkeleton = () => {
    return (
        <Card w={659} h={248} bg="white" radius={12} mb={16}>
            <Skeleton height={24} width="60%" radius="sm" mb={12} />
            <Flex align="center" gap={16} mb={16}>
                <Skeleton height={20} width={90} radius="sm" />
                <Skeleton height={18} width={100} radius="sm" />
            </Flex>
            <Box>
                <Skeleton height={18} width={120} radius="sm" mb={9} />
                <Skeleton height={20} width={105} radius="sm" mb={9} />
                <Skeleton height={20} width={140} radius="sm" mb={16} />
            </Box>
            <Skeleton height={36} width={172} radius="sm" />
        </Card>
    )
};