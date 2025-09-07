import {
  CellContext,
  ColumnDefTemplate,
  createColumnHelper,
  HeaderContext,
} from "@tanstack/react-table";

import { IUser } from "../types";

const columnHelper = createColumnHelper<IUser>();

export const useUsersTableColumns = ({
  HeaderAvatar,
  CellAvatar,
  HeaderFullName,
  CellFullName,
  HeaderEmail,
  CellEmail,
}: {
  HeaderAvatar?: ColumnDefTemplate<HeaderContext<IUser, IUser["avatar"]>>;
  CellAvatar?: ColumnDefTemplate<CellContext<IUser, IUser["avatar"]>>;
  HeaderFullName?: ColumnDefTemplate<HeaderContext<IUser, IUser["fullName"]>>;
  CellFullName?: ColumnDefTemplate<CellContext<IUser, IUser["fullName"]>>;
  HeaderEmail?: ColumnDefTemplate<HeaderContext<IUser, IUser["email"]>>;
  CellEmail?: ColumnDefTemplate<CellContext<IUser, IUser["email"]>>;
}) => {
  const columns = [
    columnHelper.accessor("avatar", {
      header: HeaderAvatar,
      cell: CellAvatar,
    }),
    columnHelper.accessor("fullName", {
      header: HeaderFullName,
      cell: CellFullName,
    }),
    columnHelper.accessor("email", {
      header: HeaderEmail,
      cell: CellEmail,
    }),
  ];

  return { columns };
};
