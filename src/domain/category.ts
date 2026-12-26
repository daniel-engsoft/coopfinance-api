export const CATEGORY_TYPES = [
    "INCOME",
    "EXPENSE"
] as const;

export type CategoryType = (typeof CATEGORY_TYPES)[number];

export interface Category {
    id: string;
    name: string;
    type: CategoryType;
    createdAt: Date;
}