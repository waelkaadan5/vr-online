import { useQuery } from "@tanstack/react-query";
import { getCountries } from "../api/countries and cities";

export default function useCountries() {
  return useQuery({ queryKey: ["countries"], queryFn: getCountries });
}
