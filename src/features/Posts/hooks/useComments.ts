import { apiClient } from '@/core/api/apiClient';
import { TComment } from '@/shared/types/Comment';
import { useQuery } from '@tanstack/react-query';

export const useComments = (id: number) => {
    return useQuery({
        queryKey: ['comments', id],
        queryFn: async () => {
            const response = await apiClient.get<Array<TComment>>(`posts/${id}/comments`);
            return response.data;
        },
    });
};
