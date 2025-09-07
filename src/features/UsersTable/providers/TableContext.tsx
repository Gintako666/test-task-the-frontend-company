import { createContext, ReactNode, useContext } from "react";

import { UseUsersTableValue } from "../../../shared/types";

export const TableContext = createContext<UseUsersTableValue | null>(null);

export function useTableContext() {
  const context = useContext(TableContext);

  if (!context) {
    throw new Error(
      "Table components must be used within a Table root component",
    );
  }

  return context;
}

export function TableWrapper({
  value,
  children,
}: {
  value: UseUsersTableValue;
  children: ReactNode;
}) {
  return (
    <TableContext.Provider value={value}>{children}</TableContext.Provider>
  );
}
