import { QueryClient } from "@tanstack/react-query";

export const handleSuccess = (queryClient: QueryClient) => {
    queryClient.invalidateQueries({queryKey: ['users']});
}