import { HStack } from '@chakra-ui/react';
import {Navigate, useLocation} from 'react-router-dom';
import {useCustomAuth} from 'providers/auth-provider';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

/**
 * Protected Route Component
 *
 * Wraps routes that require authentication.
 * Redirects to login page if user is not authenticated.
 */
export function ProtectedRoute({children}: ProtectedRouteProps) {
    const location = useLocation();
    const {isAuthenticated, isLoading} = useCustomAuth();

    // Show loading state while checking authentication
    if (isLoading) {
        return <HStack className='app-default-bg'>Loading...</HStack>;
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        // Save the location they were trying to access as URL parameter
        const redirectPath = location.pathname + location.search;
        return <Navigate to={`/login?redirect=${encodeURIComponent(redirectPath)}`} replace/>;
    }

    // Render the protected content
    return <HStack className='app-default-bg'>{children}</HStack>;
}

export default ProtectedRoute;

