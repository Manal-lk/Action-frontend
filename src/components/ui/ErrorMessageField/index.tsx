import React from "react";
import {ErrorMessage} from "@hookform/error-message";

interface ErrorMessageProps {
    errors: { [x: string]: any; } | undefined;
    name: string;
}

export const ErrorMessageField: React.FC<ErrorMessageProps> = ({ errors, name }) => {
    return (
        <ErrorMessage
            errors={errors}
            name={name}
            as="span"
            style={{
                color: 'red',
                fontSize: 'small',
                fontWeight: 'lighter'
            }}
        />
    );
};
