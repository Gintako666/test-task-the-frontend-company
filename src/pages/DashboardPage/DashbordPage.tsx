// export const DashbordPage = () => {
//   return (
//     <div className="p-6 bg-white rounded-3xl">
//       <TableUsers />
//     </div>
//   );
// };

import * as React from "react";

import { TableUsers } from "../../features/UsersTable/ui/UsersTable";

export function DashbordPage() {
  return <TableUsers />;
}
