import { z } from "zod";

import { CATEGORY_TYPES } from "../domain/category.js";

export const createCategorySchema = z.strictObject({
    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .max(40, "Name must contain at most 40 characters"),

    type: z.enum(CATEGORY_TYPES)
});

export type CreateCategoryInput = z.infer<
    typeof createCategorySchema
>;