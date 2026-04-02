import {useCallback, useState} from 'react';
import {Spinner} from '@chakra-ui/react';
import {
    ActionStack,
    BackdropBlur,
    ButtonIcon,
    CardHeader,
    ContentGrid,
    ErrorMessage,
    Eyebrow,
    LoginCard,
    LoginPageWrapper,
    SignInButton,
    Subtitle,
    SupportText,
    Title,
} from './LoginPage.styled';
import {useCustomAuth} from "providers/auth-provider";
import {useTranslation} from 'react-i18next';

export function LoginPage() {
    const {t} = useTranslation();
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const {loginWithRedirect} = useCustomAuth();

    const handleLogin = useCallback(async () => {
        setError(null);
        setIsLoggingIn(true);
        try {
            // Get the redirect path from URL params (e.g., /login?redirect=/workspace/123)
            const urlParams = new URLSearchParams(window.location.search);
            const redirectPath = urlParams.get('redirect') || '/';
            
            // Save the redirect path in sessionStorage before Keycloak redirects
            sessionStorage.setItem('redirectAfterLogin', redirectPath);
            
            await loginWithRedirect({
                redirectUri: window.location.origin,
            });
        } catch (err) {
            setError(t('common.loginFailed'));
        } finally {
            setIsLoggingIn(false);
        }
    }, [loginWithRedirect, t]);

    return (
        <LoginPageWrapper>
            <BackdropBlur aria-hidden/>
            <ContentGrid>
                <LoginCard>
                    <CardHeader>
                        <Eyebrow>{t('common.loginSecondary', {defaultValue: 'Secure access'})}</Eyebrow>
                        <Title as="h2" size="lg">
                            {t('common.signIn')}
                        </Title>
                        <Subtitle>
                            {t('common.loginHelper', {defaultValue: t('common.signIn')})}
                        </Subtitle>
                    </CardHeader>

                    <ActionStack>
                        {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
                        <SignInButton
                            onClick={handleLogin}
                            isDisabled={isLoggingIn}
                            isLoading={isLoggingIn}
                            loadingText={t('common.signingIn')}
                            spinner={<Spinner size="sm" color="bg.surface"/>}
                            leftIcon={<ButtonIcon aria-hidden/>}
                        >
                            {t('common.signIn')}
                        </SignInButton>


                        <SupportText>
                            {t('common.loginSupport', {defaultValue: 'Need access? Contact your admin.'})}
                        </SupportText>
                    </ActionStack>
                </LoginCard>
            </ContentGrid>
        </LoginPageWrapper>
    );
}

export default LoginPage;