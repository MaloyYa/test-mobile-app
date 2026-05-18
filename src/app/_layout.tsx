import { ThemeProvider } from '@/core/providers/themeProvider';
import { ThemedLayout } from '@/shared/components/ThemedLayout';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const queryClient = new QueryClient();
export default function RootLayout() {
    return (
        <ThemeProvider>
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider>
                    <ThemedLayout />
                </SafeAreaProvider>
            </QueryClientProvider>
        </ThemeProvider>
    );
}
