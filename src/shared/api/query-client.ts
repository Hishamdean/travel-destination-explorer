import { QueryClient } from "@tanstack/query-core";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: import.meta.env.DEV ? 0 : 5,
    },
  },
});
