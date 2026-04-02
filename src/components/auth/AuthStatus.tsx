import {Badge, Box, HStack} from '@chakra-ui/react';

interface AuthStatusProps {
    showOnlyWhenAuthenticated?: boolean;
    variant?: 'subtle' | 'solid' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

export const AuthStatus = ({
                               showOnlyWhenAuthenticated = false,
                               variant = 'subtle',
                               size = 'sm',
                           }: AuthStatusProps) => {

    // TODO: Replace with actual user info from your auth system
    const userInfo = {
        isAuthenticated: true,
        name: 'User'
    };

    if (showOnlyWhenAuthenticated && !userInfo.isAuthenticated) {
        return null;
    }

    return (
        <HStack gap={2}>
            <Badge
                colorScheme={userInfo.isAuthenticated ? 'green' : 'red'}
                variant={variant}
                size={size}
            >
                {userInfo.isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
            </Badge>
            {userInfo.isAuthenticated && userInfo.name && (
                <Box fontSize="sm" color="gray.600">
                    as {userInfo.name}
                </Box>
            )}
        </HStack>
    );
};

export default AuthStatus;
