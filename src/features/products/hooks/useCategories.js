import { useQuery } from "@tanstack/react-query";
import { categoriesApi } from "../api/categoriesApi";
function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: categoriesApi.getAll,
  });
}

export default useCategories;