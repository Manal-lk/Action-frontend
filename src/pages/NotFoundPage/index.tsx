import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {NotFoundCode, NotFoundContainer, NotFoundWrapper,} from './NotFoundPage.styled';
import {Button, Heading, Text, VStack} from "@chakra-ui/react";

export function NotFoundPage() {
    const {t} = useTranslation();
    
    return (
        <NotFoundWrapper>
            <NotFoundContainer>
                <VStack align="center">
                    <NotFoundCode>404</NotFoundCode>
                    <Heading as="h1" size="xl" textAlign="center">
                        {t('notFoundPage.title')}
                    </Heading>
                    <Text color="gray.600" textAlign="center" fontSize="lg">
                        {t('notFoundPage.description')}
                    </Text>
                    <Link to="/" style={{textDecoration: 'none'}}>
                        <Button
                            variant="outline" size="lg" colorScheme="blue">
                            {t('notFoundPage.backToHome')}
                        </Button>
                    </Link>
                </VStack>
            </NotFoundContainer>
        </NotFoundWrapper>
    );
}

export default NotFoundPage;

