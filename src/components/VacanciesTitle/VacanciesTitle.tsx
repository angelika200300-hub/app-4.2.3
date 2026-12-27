import { useState } from 'react';
import { Box, Text, Container, Flex, Input, Button } from '@mantine/core';
import { Search } from '@/components/icons/Search';
import type { VacanciesTitleProps } from '@/api/types';

import '@mantine/core/styles.css';
import './VacanciesTitle.css';


export const VacanciesTitle = ({ search, onSearchChange, loading }: VacanciesTitleProps) => {

    const [value, setValue] = useState(search);
    const applySearch = () => {
        onSearchChange(value.trim());
    };
    return (
        <Container className='listVacanciesLine' size={1000} strategy='grid' h={114} bg='#F6F6F7'>
            <Flex justify='space-between' align='center' h='100%'>
                <Box>
                    <Text fw={700} fz={26}>Список вакансий</Text>
                    <Text fw={500} fz={20} c='#0F0F1080'>
                        по профессии Frontend-разработчик
                    </Text>
                </Box>

                <Flex gap={12}>
                    <Input
                        placeholder='Должность или название компании'
                        w='403'
                        size='md'
                        leftSection={<Search />}
                        value={value}
                        onChange={(e) => setValue(e.currentTarget.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                applySearch();
                            }
                        }}
                    />
                    <Button
                        variant='filled'
                        radius={4}
                        fz={16}
                        fw={400}
                        bg='#4263EB'
                        h='42'
                        w='93'
                        loading={loading}
                        onClick={applySearch}
                    >Найти
                    </Button>
                </Flex>
            </Flex>
        </Container>
    )
}