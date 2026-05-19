import { apiClient } from '@/core/api/apiClient';
import { TUser } from '@/shared/types/User';
import { useQuery } from '@tanstack/react-query';

export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const { data } = await apiClient.get<TUser[]>('users');
            return data;
        },
    });
};
