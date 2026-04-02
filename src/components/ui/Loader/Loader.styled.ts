import styled from 'styled-components';
import { Box, Spinner } from '@chakra-ui/react';

export const LoaderOverlay = styled(Box)`
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.3);
    backdrop-filter: blur(12px);
    z-index: 9999;
`;

export const LoaderContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--action-plan-spacing-md, 16px);
`;

export const LoaderSpinner = styled(Spinner)`
    width: 48px;
    height: 48px;
    color: var(--chakra-colors-brand-primary, #121271);
`;

export const LoaderText = styled(Box)`
    color: var(--chakra-colors-text-primary, #0f0f5f);
    font-size: var(--action-plan-font-size-md, 16px);
    font-weight: var(--action-plan-font-weight-medium, 500);
    text-align: center;
`;
