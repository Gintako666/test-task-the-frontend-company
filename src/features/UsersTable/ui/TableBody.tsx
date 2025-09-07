import { flexRender } from "@tanstack/react-table";

import {
  TableBody as TableBodyUI,
  TableCell,
  TableRow,
} from "@/shared/ui/Table/ui/Table";

import { useTableContext } from "../providers/TableContext";

export function TableBody() {
  const { table, virtualizer } = useTableContext();

  const { rows } = table.getRowModel();

  return (
    <TableBodyUI className="translate-y-0">
      {virtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index];
        return (
          <TableRow
            key={row.id}
            className="border-b hover:bg-gray-50 absolute top-0 left-0 w-full"
            style={{
              height: `${virtualRow.size}px`,
              transform: `translateY(${virtualRow.start}px)`,
            }}
          >
            {row.getVisibleCells().map((cell) => {
              return (
                <TableCell
                  key={cell.id}
                  className="px-4 py-2 text-start text-sm text-gray-900 border-r last:border-r-0"
                  style={{ width: cell.column.getSize() }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              );
            })}
          </TableRow>
        );
      })}
    </TableBodyUI>
  );
}
