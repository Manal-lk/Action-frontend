import {ZodError, ZodSchema} from 'zod';

type CustomErrorMessages = Partial<Record<string, string>>;

type ValidationResult = {
    isSuccess: boolean;
    data: unknown;
}

export const validateFormBySchema = (
    schema: ZodSchema,
    data: unknown,
    setErrors: (errors: Record<string, string> | ((prevErrors: Record<string, string>) => Record<string, string>)) => void,
    customMessages?: CustomErrorMessages,
    fieldName?: string,
): ValidationResult => {
    try {
        const validatedData = schema.parse(data);

        if (fieldName) {
            setErrors((prevErrors) => {
                const newErrors = { ...prevErrors };
                delete newErrors[fieldName];
                return newErrors;
            });
        }

        return { isSuccess: true, data: validatedData };
    } catch (error) {
        if (error instanceof ZodError) {
            const errors: Record<string, string> = {};

            error.errors.forEach((err) => {
                if (fieldName) {
                    errors[fieldName] = customMessages?.[fieldName] || err.message;
                }
                else {
                    const errorFieldName = err.path[0] as string;
                    errors[errorFieldName] = customMessages?.[errorFieldName] || err.message;
                }
            });

            setErrors((prevErrors) => ({
                ...prevErrors,
                ...errors,
            }));
        }
        return { isSuccess: false, data: {} };
    }
}
