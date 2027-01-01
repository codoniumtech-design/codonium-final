import type { Request } from "express";

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function parseListQuery(
  query: Request["query"],
  opts: {
    searchFields: string[];
    allowedSort: string[];
    defaultSort: string;
    allowedStatus?: string[];
    /** Extra exact-match filterable fields, e.g. { source: ["book-page", "email-campaign"] }. */
    exactFilters?: Record<string, string[]>;
  }
) {
  const page = Math.max(1, parseInt(String(query.page ?? "1"), 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(String(query.limit ?? "20"), 10) || 20));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};

  const search = typeof query.search === "string" ? query.search.trim() : "";
  if (search && opts.searchFields.length > 0) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = opts.searchFields.map((field) => ({ [field]: regex }));
  }

  const status = typeof query.status === "string" ? query.status : "";
  if (status && opts.allowedStatus?.includes(status)) {
    filter.status = status;
  }

  for (const [field, allowedValues] of Object.entries(opts.exactFilters ?? {})) {
    const value = query[field];
    if (typeof value === "string" && value && allowedValues.includes(value)) {
      filter[field] = value;
    }
  }

  let sortField = opts.defaultSort;
  let sortDir: 1 | -1 = -1;
  if (typeof query.sort === "string" && query.sort) {
    const [field, dir] = query.sort.split(":");
    if (opts.allowedSort.includes(field)) {
      sortField = field;
      sortDir = dir === "asc" ? 1 : -1;
    }
  }

  return { page, limit, skip, filter, sort: { [sortField]: sortDir } as Record<string, 1 | -1> };
}

export function paginatedResponse<T>(items: T[], total: number, page: number, limit: number) {
  return { items, total, page, pages: Math.max(1, Math.ceil(total / limit)) };
}
