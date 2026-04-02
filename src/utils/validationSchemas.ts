import {z} from "zod";

// Form data type automatically inferred from schema
export const userValidationSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, "Full name must be at least 2 characters")
        .max(50, "Full name must be less than 50 characters"),
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),
    azureId: z.string().optional(),
});

// Zod validation schema
export const createUpdateBoardSchema = z.object({
    boardName: z
        .string()
        .min(1, "Board name is required")
        .max(100, "Board name must be 100 characters or less")
        .trim(),
    workspace: z
        .object({ id: z.number(), name: z.string() }, { message: "Workspace is required" }),
    description: z.string().optional(),
});


// Type automatically derived from the schema
export type UserFormData = z.infer<typeof userValidationSchema>;