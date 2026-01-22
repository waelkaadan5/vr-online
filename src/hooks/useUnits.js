import { useMutation, useQuery } from "@tanstack/react-query";
import { getProjectUnits, getUnitById } from "../api/units";

export function useUnits(key) {
  return useQuery({
    queryKey: [`units`, key],
    queryFn: getProjectUnits,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
}

export function useGetUnitById() {
  return useMutation({
    mutationFn: (id) => getUnitById(id),
  });
}
