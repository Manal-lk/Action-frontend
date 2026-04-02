import {type ComponentType, type FC, type ReactElement, useEffect} from 'react';
import {setAuthInfo} from 'services/slices/auth';
import {useDispatch} from 'react-redux';
import {useCustomAuth} from './AuthContext';

const defaultOnRedirecting = (): ReactElement => <div>Loading...</div>;

export interface WithAuthenticationRequiredOptions {
    onRedirecting?: () => ReactElement;
}

export const ProtectedComponent: FC<{ element: ComponentType }> = function ({element}) {
    const ProtectedElement = withAuthenticationRequired(element);
    return <ProtectedElement/>;
};

const withAuthenticationRequired = <P extends object>(
    Component: ComponentType<P>,
    options: WithAuthenticationRequiredOptions = {},
): FC<P> => {
    return function WithAuthenticationRequired(props: P): ReactElement {
        const {onRedirecting = defaultOnRedirecting} = options;
        const {isAuthenticated, isLoading, loginWithRedirect, user} = useCustomAuth();
        const dispatch = useDispatch();

        useEffect(() => {
            if (isAuthenticated) {
                dispatch(setAuthInfo({isAuthenticated, user}));
                return;
            }
            if (isLoading) return;
            const opts = {
                redirectUri: window.location.origin,
            };
            // eslint-disable-next-line @typescript-eslint/no-floating-promises
            (async (): Promise<void> => {
                await loginWithRedirect(opts);
            })();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [isLoading, isAuthenticated, loginWithRedirect, user]);

        return isAuthenticated ? <Component {...props} /> : onRedirecting();
    };
};

export default withAuthenticationRequired;
