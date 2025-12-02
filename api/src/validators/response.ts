import { ZodError } from "zod";

export interface APIResponse {
    success: boolean;
    message: string;
    data?: any;
    meta?: { [key:string]: any};
}

export function success(data: any, message: string = "Request successful",
    meta?: {[key: string]:any}): APIResponse {
    const response: APIResponse = {
        success: true,
        message, 
        data,
        
    };
    if (meta) {
        response.meta = meta;
    }
    return response;
}

export function error(message: string, meta?: {[key: string]: any}): APIResponse {
    const response: APIResponse = {
        success: false, 
        message,
    }
    if (meta) {
        response.meta = meta;
    }
    return response;
};

export function formatZodError(error: ZodError) {
  return {
    issues: error.issues,
    name: error.name,
  };
}

export function paginated<T>(data: any[], page: number, limit: number, totalCount: number,
  message: string = "Request successful"): APIResponse {
  const totalPages = Math.ceil(totalCount / limit);
  return success(data, message, {
    page,
    limit,
    totalPages,
    totalCount,
  });
}