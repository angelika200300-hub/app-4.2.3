import { Text, Container, Flex, Badge, Anchor } from '@mantine/core';
import { Logo } from '@/components/icons/Logo';
import { Vector } from '@/components/icons/Vector';

import '@mantine/core/styles.css';
import './Header.css';

export const Header = () => {
    return (
        <Container strategy='grid' data-breakout h={60} px={20} bg='white'>
            <Flex className='headerTitle' data-breakout align='center' w='100%' h='100%'>
                <Flex align='center' gap='xs'>
                    <Logo />
                    <Text fw={600} fz={16}>.FrontEnd</Text>
                </Flex>
                <Flex className='headerMe' align='center' gap={24}>
                    <Flex align='center' gap={8}>
                        <Anchor className='headerTitleLink' href='#' fw={500} fz={14} c='inherit' underline='never'>Вакансии FE</Anchor>
                        <Badge h={6} w={6} c='#4263EB' circle p={0} />
                    </Flex>
                    <Flex align='center' gap={8}>
                        <Vector />
                        <Text className='hederTitleMe' fw={500} fz={14}>Обо мне</Text>
                    </Flex>
                </Flex>
            </Flex>
        </Container>

    )
}