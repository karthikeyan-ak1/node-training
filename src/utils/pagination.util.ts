import { PaginationOptions, PaginationResult } from "../types/pagination.type";

export const getPagination = (
  options: PaginationOptions,
  maxLimit = 100,
  defaultLimit = 10
): PaginationResult => {
  const rawPage =  parseInt(options.page ?? "", 10)

  const rawLimit = parseInt(options.limit ?? "", 10)

  const page = rawPage > 0 ? rawPage : 1;
  const limit =
    rawLimit > 0 && rawLimit <= maxLimit ? rawLimit : defaultLimit;

  const skip = (page - 1) * limit;

  return { page, limit, skip };
};
