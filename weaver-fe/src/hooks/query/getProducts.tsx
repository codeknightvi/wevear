import { useQuery } from "@tanstack/react-query";

export const useGetPorducts = function () {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch(`http://localhost:3000/products`);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
  });
  return { data, isLoading, isError, error };
};
