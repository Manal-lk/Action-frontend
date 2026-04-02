import styled from 'styled-components';
import {Box, Button, Heading, VStack} from '@chakra-ui/react';

export const LoginPageWrapper = styled(Box)`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--action-plan-spacing-xl, 32px);
    background: linear-gradient(135deg, #fafbff 0%, #f0f3ff 50%, #f5f0ff 100%);
    position: relative;
    overflow: hidden;

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 20% 30%, rgba(18, 18, 113, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(91, 69, 255, 0.06) 0%, transparent 50%),
        radial-gradient(circle at 10% 80%, rgba(6, 234, 151, 0.04) 0%, transparent 50%);
        pointer-events: none;
    }
`;

export const BackdropBlur = styled(Box)`
    position: absolute;
    inset: 0;
    backdrop-filter: blur(60px);
    opacity: 0.6;
`;

export const LoginCard = styled(Box)`
    position: relative;
    width: 100%;
    max-width: 480px;
    background: rgba(255, 255, 255, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: var(--action-plan-radius-2xl, 20px);
    box-shadow: 0 32px 80px rgba(18, 18, 113, 0.08),
    0 8px 24px rgba(18, 18, 113, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
    padding: var(--action-plan-spacing-2xl, 40px);
    backdrop-filter: blur(20px);
    z-index: 1;

    @media (max-width: 640px) {
        padding: var(--action-plan-spacing-xl, 24px);
        border-radius: var(--action-plan-radius-xl, 16px);
    }
`;

export const ContentGrid = styled(Box)`
    position: relative;
    width: 100%;
    max-width: 480px;
    z-index: 2;
`;

export const CardHeader = styled(VStack)`
    width: 100%;
    align-items: flex-start;
    gap: var(--action-plan-spacing-md, 16px);
    margin-bottom: var(--action-plan-spacing-xl, 28px);
`;

export const Eyebrow = styled(Box)`
    display: inline-flex;
    align-items: center;
    gap: var(--action-plan-spacing-2xs, 6px);
    padding: var(--action-plan-spacing-3xs, 6px) var(--action-plan-spacing-sm, 12px);
    border-radius: var(--action-plan-radius-lg, 12px);
    background: linear-gradient(135deg, var(--chakra-colors-brand-primarySubtle, #e6e6f2) 0%, rgba(91, 69, 255, 0.08) 100%);
    color: var(--chakra-colors-brand-primary, #121271);
    font-size: var(--action-plan-font-size-xs, 12px);
    font-weight: var(--action-plan-font-weight-semibold, 600);
    letter-spacing: 0.05em;
    text-transform: uppercase;
    margin-bottom: 10px;
`;

export const Title = styled(Heading)`
    color: inherit;
    font-weight: var(--action-plan-font-weight-bold, 700);
    letter-spacing: -0.02em;
`;

export const Subtitle = styled(Box)`
    color: var(--chakra-colors-text-secondary, #5a6b7f);
    font-size: var(--action-plan-font-size-md, 15px);
    line-height: 1.6;
    font-weight: 400;
    text-align: center;
`;

export const ErrorMessage = styled(Box)`
    width: 100%;
    background: rgba(242, 78, 89, 0.08);
    color: #d32f2f;
    padding: var(--action-plan-spacing-md, 14px) var(--action-plan-spacing-lg, 16px);
    border-radius: var(--action-plan-radius-md, 10px);
    font-size: var(--action-plan-font-size-sm, 13px);
    border: 1px solid rgba(242, 78, 89, 0.18);
    font-weight: 500;
    animation: slideIn 0.3s ease;

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

export const ActionStack = styled(VStack)`
    width: 100%;
    align-items: stretch;
    gap: var(--action-plan-spacing-lg, 20px);
    margin-top: var(--action-plan-spacing-lg, 24px);
`;

export const SignInButton = styled(Button)`
    width: 100%;
    height: 48px;
    border-radius: var(--action-plan-radius-lg, 12px);
    background: linear-gradient(135deg, var(--chakra-colors-brand-primary, #121271) 0%, var(--chakra-colors-brand-secondary, #5b45ff) 100%);
    color: var(--chakra-colors-bg-surface, #ffffff);
    border: 1px solid rgba(91, 69, 255, 0.4);
    box-shadow: 0 12px 32px rgba(18, 18, 113, 0.15),
    0 2px 8px rgba(91, 69, 255, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
    font-weight: var(--action-plan-font-weight-semibold, 600);
    gap: var(--action-plan-spacing-xs, 8px);
    letter-spacing: 0.01em;
    transition: all 0.3s ease;

    &:hover {
        background: linear-gradient(135deg, var(--chakra-colors-brand-secondary, #5b45ff) 0%, var(--chakra-colors-brand-primary, #121271) 100%);
        box-shadow: 0 16px 48px rgba(18, 18, 113, 0.25),
        0 4px 12px rgba(91, 69, 255, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.15);
        transform: translateY(-1px);
    }

    &:disabled,
    &[data-disabled] {
        opacity: 0.65;
        cursor: not-allowed;
        box-shadow: none;
    }
`;

export const HelperText = styled(Box)`
    width: 100%;
    text-align: center;
    color: var(--chakra-colors-text-tertiary, #8b92a6);
    font-size: var(--action-plan-font-size-sm, 13px);
    font-weight: 400;
    margin-top: var(--action-plan-spacing-xs, 4px);
`;

export const SupportText = styled(Box)`
    width: 100%;
    text-align: center;
    color: var(--chakra-colors-text-secondary, #6a7585);
    font-size: var(--action-plan-font-size-sm, 13px);
    font-weight: 400;
    margin-top: var(--action-plan-spacing-sm, 8px);
`;

export const ButtonIcon = styled(Box)`
    position: relative;
    width: 16px;
    height: 16px;
    border: 2px solid var(--chakra-colors-bg-surface, #ffffff);
    border-radius: 4px;
    box-sizing: border-box;
    flex-shrink: 0;

    &::before {
        content: '';
        position: absolute;
        top: -6px;
        left: 2px;
        right: 2px;
        height: 6px;
        border: 2px solid var(--chakra-colors-bg-surface, #ffffff);
        border-bottom: none;
        border-radius: 6px 6px 0 0;
        box-sizing: border-box;
    }

    &::after {
        content: '';
        position: absolute;
        top: 4px;
        left: 5px;
        width: 4px;
        height: 4px;
        background: var(--chakra-colors-bg-surface, #ffffff);
        border-radius: 1px;
    }
`;
