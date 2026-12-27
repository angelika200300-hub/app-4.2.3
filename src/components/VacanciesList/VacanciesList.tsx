import { Flex } from '@mantine/core';
import '@mantine/core/styles.css';
import { Skills } from './Skills/Skills';
import { Vacancies } from './Vacancies/Vacancies';
import type { VacanciesListProps } from '@/api/types';

export const VacanciesList = ({ jobs, loading, city, onCityChange, skills, onSkillsChange, }: VacanciesListProps) => {

    return (
        <Flex justify="center" align="flex-start" gap={24} pt={24} wrap="nowrap" w="100%">
            <Skills
                city={city}
                onCityChange={onCityChange}
                skills={skills}
                onSkillsChange={onSkillsChange} />
            <Vacancies jobs={jobs} loading={loading} />
        </Flex>
    );
};