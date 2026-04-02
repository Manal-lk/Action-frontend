import { z } from "zod";

/**
 * Returns a Zod schema for the Create Action form, using i18n for error messages.
 * @param t Translation function (from useTranslation or i18next)
 * @param updateMode Optional flag indicating if the form is in update mode (default: false)
 */
export function createActionFormSchema(
  t: (key: string, params?: any) => string,
  updateMode: boolean = false,
) {
  return z.object({
    title: z.string().min(1, {
      message: t("validation.required", { field: t("action.labels.title") }),
    }),
    assignee: z
      .object({
        id: z.number(),
        name: z.string(),
      })
      .optional(),
    members: z
      .array(
        z.object({
          id: z.number(),
          name: z.string(),
        }),
      )
      .optional(),
    priority: z.object(
      {
        id: z.number(),
        label: z.string(),
      },
      {
        required_error: t("validation.required", {
          field: t("action.labels.priority"),
        }),
      },
    ),
    boardColumn: z.object(
      {
        id: z.number(),
        name: z.string(),
        actionsLength: z.number().optional(),
      },
      {
        required_error: t("validation.required", {
          field: t("action.labels.column"),
        }),
      },
    ),
    description: z.string().optional(),
    dueDate: z
      .date()
      .refine(
        (date) => {
          if (date == null || updateMode) return true;
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const selected = new Date(date);
          selected.setHours(0, 0, 0, 0);
          return selected >= today;
        },
        { message: t("validation.dueDateNotPast") },
      )
      .optional(),
    estimation: z.preprocess(
      (value) => {
        if (Number.isNaN(value) || value === null || value === undefined) {
          return undefined;
        }
        return value;
      },
      z
        .number()
        .min(0, {
          message: t("validation.minValue", {
            field: t("action.labels.estimation"),
            min: 0,
          }),
        })
        .max(100, {
          message: t("validation.maxValue", {
            field: t("action.labels.estimation"),
            max: 100,
          }),
        })
        .optional(),
    ),
    checkLists: z
      .array(
        z.object({
          id: z.number().optional(),
          title: z
            .string()
            .min(1, { message: t("validation.required", { field: "Title" }) }),
          items: z.array(
            z.object({
              id: z.number().optional(),
              description: z.string().min(1, {
                message: t("validation.required", {
                  field: "Checklist Item Description",
                }),
              }),
              checked: z.boolean(),
            }),
          ),
        }),
      )
      .optional(),
  });
}
