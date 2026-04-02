import { generateCssVariables } from '@/utils/generateCssVariables';
import type { SystemStyleObject } from '@chakra-ui/react';

const cssVariables = generateCssVariables();

export const globalCss: Record<string, SystemStyleObject> = {
    ':root': cssVariables as unknown as SystemStyleObject,
    ':root[data-theme="dark"]': cssVariables as unknown as SystemStyleObject, // For dark mode support if needed
    html: {
        colorScheme: "light dark",
        scrollBehavior: "smooth",
    },
    "html, body": {
        height: "100%",
        margin: 0,
        padding: 0,
    },
    body: {
        fontFamily: "body",
        bg: "bg.surface",
        color: "text.primary",
    },
 
    ".app-default-bg": {
        bg: "bg.surface",
    },
    "*::placeholder": {
        color: "text.tertiary",
    },
    "::-webkit-scrollbar": {
        width: "8px",
        height: "8px",
    },
    "::-webkit-scrollbar-track": {
        bg: "brand.primarySubtle",
    },
    "::-webkit-scrollbar-thumb": {
        bg: "brand.secondary",
        borderRadius: "4px",
    },
    "::-webkit-scrollbar-thumb:hover": {
        bg: "brand.tertiary",
    },
};