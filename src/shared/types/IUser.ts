import { useUsersTable } from "../../features/UsersTable/hooks/useUsersTable";

export type IUser = {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  country: string;
  city: string;
  state: string;
  postCode: string;
  street: string;
  streetNumber: string;
  id: number;
  fullName: string;
  avatar: string;
};
export type UseUsersTableValue = ReturnType<typeof useUsersTable>;
