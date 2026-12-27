export interface Job {
    id: number;
    company_name: string;
    name: string;
    city: string;
    salary: number;
    published_at: string;
    short_description: string;
    space: Space;
    skills: string;
    experience: string;
}

export interface JobsResponse {
    success: boolean;
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        itemsPerPage: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
    jobs: Job[];
}

export enum Space {
    Office = 'office',
    Hybrid = 'hybrid',
    Remote = 'remote',
}

export const spaceConfig: Record<Space, { label: string; bg: string; color: string }> = {
    [Space.Remote]: { label: 'Можно удалённо', bg: '#4263EB', color: '#FFFFFF' },
    [Space.Office]: { label: 'Офис', bg: '#0F0F101A', color: '#0F0F10' },
    [Space.Hybrid]: { label: 'Гибрид', bg: '#0F0F10', color: '#FFFFFF' },
};

export interface VacanciesProps {
    jobs: Job[];
    loading: boolean;
}

export interface VacanciesListProps {
    jobs: Job[];
    loading: boolean;
    city: string | null;
    onCityChange: (city: string | null) => void;
    skills: string[];
    onSkillsChange: (skills: string[]) => void;
}

export interface SkillsProps {
    city: string | null;
    onCityChange: (city: string | null) => void;
    skills: string[];
    onSkillsChange: (skills: string[]) => void;
}

export interface VacanciesPaginationProps {
    total: number;
    page: number;
    onChange: (page: number) => void;
}

export interface VacanciesTitleProps {
    search: string;
    onSearchChange: (search: string) => void;
    loading: boolean;
}