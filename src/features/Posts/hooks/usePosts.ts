import { apiClient } from '@/core/api/apiClient';
import { TPost } from '@/shared/types/Post';
import { useQuery } from '@tanstack/react-query';

export const usePosts = () => {
    return useQuery({
        queryKey: ['posts'],
        queryFn: async () => {
            const response = await apiClient.get<Promise<TPost[]>>('posts');
            return response?.data;
        },
        staleTime: 60 * 1000 * 2,
    });
};
