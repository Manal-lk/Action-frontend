import {Text, VStack} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {LoadingContainer, LoadingDot, LoadingWrapper, SpinnerWrapper,} from './LoadingPage.styled';

export function LoadingPage() {
    const {t} = useTranslation();
    
    return (
        <LoadingWrapper>
            <LoadingContainer>
                <VStack align="center">
                    <SpinnerWrapper>
                        <LoadingDot $delay={0}/>
                        <LoadingDot $delay={0.2}/>
                        <LoadingDot $delay={0.4}/>
                    </SpinnerWrapper>
                    <Text fontSize="xl" color="gray.500">
                        {t('common.loading')}
                    </Text>
                </VStack>
            </LoadingContainer>
        </LoadingWrapper>
    );
}

export default LoadingPage;

