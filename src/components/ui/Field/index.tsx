import React from "react";
import { Box, Text } from "@chakra-ui/react";

interface FieldProps {
    label: string;
    required?: boolean;
    children: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({ label, children }) => {
    return (
        <Box>
            <Text
                as="label"
                fontSize="12px"
                fontWeight="500"
                lineHeight="18px"
                color="createBoard.label"
                mb="0.5px"
                display="block"
            >
                {label}
            </Text>
            {children}
        </Box>
    );
};
