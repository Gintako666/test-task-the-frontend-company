import React from "react";

import { Input } from "@/shared/ui/Input/ui/Input";
import { Select, SelectItem } from "@/shared/ui/Select/ui/Select";

import { useFilters } from "../hooks/useFilters";

export const Filters = React.memo(() => {
  const {
    onSearchChange,
    onGenderChange,
    onCountryChange,
    genders,
    countries,
    filters,
  } = useFilters();

  return (
    <div className="flex items-start gap-2 pb-6 max-sm:flex-col">
      <div className="flex items-start gap-2 flex-col">
        <label htmlFor="search">Search</label>
        <Input
          type="text"
          onChange={(e) => onSearchChange(e.target.value)}
          id="search"
          placeholder="Full Name"
          value={filters.search}
        />
      </div>
      <div className="flex items-start gap-2 flex-col">
        <label htmlFor="gender">Gender</label>
        <Select
          placeholder="Gender"
          onChange={onGenderChange}
          value={filters.gender}
        >
          {Array.from(genders).map((gender) => (
            <SelectItem key={gender} value={gender}>
              {gender}
            </SelectItem>
          ))}
        </Select>
      </div>
      <div className="flex items-start gap-2 flex-col">
        <label htmlFor="country">Country</label>
        <Select
          placeholder="Country"
          onChange={onCountryChange}
          value={filters.country}
        >
          {Array.from(countries)
            .sort()
            .map((country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            ))}
        </Select>
      </div>
    </div>
  );
});
