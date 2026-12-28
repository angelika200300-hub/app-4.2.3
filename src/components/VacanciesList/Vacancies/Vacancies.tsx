import { Box, Card, Flex, Text, Badge, Button } from '@mantine/core';
import type { VacanciesProps } from '@/api/types';
import { spaceConfig } from '@/api/types';
import { VacanciesSkeleton } from '../VacanciesSkeleton/VacanciesSkeleton';

export const Vacancies = ({ jobs, loading }: VacanciesProps) => {
    return (
        <div>
            {loading
                ? Array.from({ length: 5 }).map((_, i) => <VacanciesSkeleton key={i} />)
                : jobs.length === 0 ? (<Box w={659} h={248} bg='white' p='md'>
                    <Text c='#0F0F1080' fz={16}>Вакансий не найдено</Text>
                </Box>)
                    : jobs.map((job) => {
                        const config = spaceConfig[job.space];

                        return (
                            <Card key={job.id} w={659} h={248} bg='white' radius={12} mb={16}>
                                <Text c='#364FC7' fw={600} fz={20} pb={8}>{job.name}</Text>
                                <Flex align='center' pb={16}>
                                    <Text fz={16} pr={16}>
                                        {Number(job.salary).toLocaleString('ru-RU')} ₽
                                    </Text>
                                    <Text fz={14} c='#0F0F1080'>{job.experience}</Text>
                                </Flex>
                                <Box>
                                    <Text fz={14} c='#0F0F1080' pb={9}>{job.company_name}</Text>
                                    <Badge color={config.bg} c={config.color} fz={9} radius={2} w='auto' px={6}>
                                        {config.label}
                                    </Badge>
                                    <Text fz={16} c='#0F0F10' pt={5} pb={16}>{job.city}</Text>
                                </Box>
                                <Button variant='filled' w={172} p={0} bg='#0F0F10' fz={14} fw={400}>
                                    Смотреть вакансию
                                </Button>
                            </Card>
                        );
                    })}
        </div>
    );
};