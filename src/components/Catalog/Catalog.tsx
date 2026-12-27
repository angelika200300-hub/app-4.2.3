import { useEffect, useState } from 'react';
import ky from 'ky';
import type { Job, JobsResponse } from '@/api/types';
import { Header } from '../Header/Header';
import { VacanciesTitle } from '../VacanciesTitle/VacanciesTitle';
import { VacanciesList } from '../VacanciesList/VacanciesList';
import { VacanciesPagination } from '../VacanciesPagination/VacanciesPagination';

export const Catalog = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [city, setCity] = useState<string | null>(null);
    const [skills, setSkills] = useState<string[]>(['JavaScript', 'React', 'Redux', 'Python']);
    const [search, setSearch] = useState('');


    useEffect(() => {
        const getAllJobs = async () => {
            setLoading(true);
            try {
                const res = await ky
                    .get('https://kata-jobs.onrender.com/api/jobs', {
                        searchParams: {
                            page,
                            ...(city ? { city } : {}),
                            ...(skills.length ? { skills: skills.join(',') } : {}),
                            ...(search ? { search } : {}),
                        },
                    })
                    .json<JobsResponse>();
                setJobs(res.jobs);
                setTotalPages(res.pagination.totalPages);
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        getAllJobs();
    }, [page, city, skills, search]);

    return (
        <>
            <Header />
            <VacanciesTitle
                search={search}
                onSearchChange={(s) => {
                    setSearch(s);
                    setPage(1);
                }}
                loading={loading}
            />
            <VacanciesList
                jobs={jobs}
                loading={loading}
                city={city}
                onCityChange={(c) => {
                    setCity(c);
                    setPage(1);
                }}
                skills={skills}
                onSkillsChange={(s) => {
                    setSkills(s);
                    setPage(1);
                }}
            />
            {!loading && (
                <VacanciesPagination
                    total={totalPages}
                    page={page}
                    onChange={setPage}
                />
            )}
        </>
    );
};