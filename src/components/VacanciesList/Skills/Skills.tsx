import { useState } from 'react';
import { Box, Card, PillsInput, Pill, Flex, Button, Select } from '@mantine/core';
import '@mantine/core/styles.css';
import './Skills.css';
import { Plus } from '@/components/icons/Plus';
import { Place } from '@/components/icons/Place';
import type { SkillsProps } from '@/api/types';

export const Skills = ({ city, onCityChange, skills, onSkillsChange, }: SkillsProps) => {
    const [input, setInput] = useState('');

    const addSkill = () => {
        const value = input.trim();
        if (!value) return;
        if (skills.some((s) => s.toLowerCase() === value.toLowerCase())) {
            setInput('');
            return;
        }

        onSkillsChange([...skills, value]);
        setInput('');
    };

    const removeSkill = (skill: string) => {
        onSkillsChange(skills.filter((s) => s !== skill));
    };
    return (
        <Box w={317} h={303} style={{ flexShrink: 0 }}>
            <Card bg='white' radius={12}>
                <Box>
                    <Flex align='flex-end' gap={8}>
                        <PillsInput
                            className='skillsSearch'
                            classNames={{ label: 'skillsSearchLabel' }}
                            label='Ключевые навыки'
                        >
                            <PillsInput.Field
                                placeholder='Навык'
                                value={input}
                                onChange={(e) => setInput(e.currentTarget.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addSkill();
                                    }
                                }}
                            />
                        </PillsInput>
                        <Button className='skillsButton' w={37} h={35} bg='#228BE6' p={0} onClick={addSkill}>
                            <Plus />
                        </Button>
                    </Flex>
                    <Pill.Group className='skillsPill'>
                        {skills.map((skill) => (
                            <Pill
                                key={skill}
                                className='pillLabel'
                                withRemoveButton
                                onRemove={() => removeSkill(skill)}
                            >
                                {skill}
                            </Pill>
                        ))}
                    </Pill.Group>
                </Box>
            </Card>

            <Card className='skillsBottom' h={84} bg='white' radius={12}>
                <Flex justify='center' align='center' h='100%'>
                    <Select
                        w={269}
                        placeholder='Все города'
                        data={[
                            { value: '', label: 'Все города' },
                            { value: 'Москва', label: 'Москва' },
                            { value: 'Санкт-Петербург', label: 'Санкт-Петербург' },
                        ]}
                        value={city ?? ''}
                        onChange={(value) => onCityChange(value || null)}
                        leftSection={<Place />}
                        leftSectionPointerEvents='none'
                    />
                </Flex>
            </Card>
        </Box>
    );
};