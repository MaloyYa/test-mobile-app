import { apiClient } from '@/core/api/apiClient';
import { useQuery } from '@tanstack/react-query';
import { TPost } from '../types/Post';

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
