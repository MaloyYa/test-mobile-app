import { apiClient } from '@/core/api/apiClient';
import { TUser } from '@/shared/types/User';
import { useQuery } from '@tanstack/react-query';

export const useUserById = (userId: number) => {
    return useQuery({
        queryKey: ['user', userId],
        queryFn: async () => {
            const { data } = await apiClient.get<TUser>(`users/${userId}`);
            return data;
        },
    });
};
