import debounce from "debounce";
import { useSearchParams } from "react-router";

import { api } from "@/shared/api/core/apiCore";
import { getSearchWith } from "@/shared/utils/searchHelper";

import { useTableContext } from "../providers/TableContext";

const handleSearch = debounce(
  ({
    setFilters,
    value,
  }: {
    setFilters: React.Dispatch<
      React.SetStateAction<{
        gender: string | null;
        country: string | null;
        search: string;
      }>
    >;
    value: string;
  }) => {
    setFilters((prev) => ({ ...prev, search: value }));
  },
  1000,
);

export const useFilters = () => {
  const { genders, countries } = api.getDictionary();
  const [searchParams, setSearchParams] = useSearchParams();

  const { setFilters, filters } = useTableContext();
  const onGenderChange = (value: string | null) => {
    setFilters((prev) => ({ ...prev, gender: value }));
    setSearchParams((prev) => getSearchWith(prev, { gender: value }));
  };
  const onCountryChange = (value: string | null) => {
    setFilters((prev) => ({ ...prev, country: value }));
    setSearchParams((prev) => getSearchWith(prev, { country: value }));
  };
  const onSearchChange = (value: string) => {
    handleSearch({ setFilters, value });
    setSearchParams((prev) => getSearchWith(prev, { search: value }));
  };

  return {
    onGenderChange,
    onCountryChange,
    onSearchChange,
    genders,
    countries,
    searchParams,
    filters,
  };
};
