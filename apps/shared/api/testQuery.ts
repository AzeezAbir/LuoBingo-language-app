import { useQuery } from '@tanstack/react-query';

export const useHelloQuery = () => {
  return useQuery({
    queryKey: ['hello'],
    queryFn: async () => {
      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { message: "Hello, world from TanStack Query!" };
    },
  });
};
