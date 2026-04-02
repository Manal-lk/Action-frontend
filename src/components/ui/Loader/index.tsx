import React from 'react';
import { Portal } from '@chakra-ui/react';
import {
    LoaderOverlay,
    LoaderContainer,
    LoaderSpinner,
    LoaderText,
} from './Loader.styled';

export interface LoaderProps {
    isOpen?: boolean;
    text?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Loader: React.FC<LoaderProps> = ({
    isOpen = false,
    text = 'Loading...',
    size = 'lg',
}) => {
    if (!isOpen) return null;

    return (
        <Portal>
            <LoaderOverlay role="progressbar" aria-label={text}>
                <LoaderContainer>
                    <LoaderSpinner
                        size={size}
                        thickness="4px"
                        speed="0.65s"
                        emptyColor="gray.200"
                    />
                    {text && <LoaderText>{text}</LoaderText>}
                </LoaderContainer>
            </LoaderOverlay>
        </Portal>
    );
};

export default Loader;
