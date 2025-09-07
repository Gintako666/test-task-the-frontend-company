import { IFilter } from "@/features/UsersTable/types";

import users from "../mocks/customers.json";
import orders from "../mocks/orders.json";

const mappedUserData = users.map((user, i) => ({
  ...user,
  fullName: `${user.firstName} ${user.lastName}`,
  id: i + 1,
  avatar: "https://i.pravatar.cc/150?img=1",
}));

const mappedOrdersData = orders.map((order, i) => ({
  ...order,
  userId: 1,
  id: i + 1,
}));

export const api = {
  getUsers: (filters: IFilter) => {
    return {
      data: mappedUserData.filter((user) => {
        const hasNoFilters =
          !filters.gender && !filters.country && !filters.search;

        if (hasNoFilters) return true;

        const matchesGender = !filters.gender || user.gender === filters.gender;
        const matchesCountry =
          !filters.country || user.country === filters.country;
        const matchesSearch =
          !filters.search ||
          user.fullName.toLowerCase().includes(filters.search.toLowerCase());

        return matchesGender && matchesCountry && matchesSearch;
      }),
    };
  },
  getUser: ({ userId }: { userId: string }) => {
    return {
      data: mappedUserData.find((user) => user.id === Number(userId)),
    };
  },
  getOrders: ({ userId }: { userId: string }) => {
    return {
      data: mappedOrdersData.filter((order) => order.userId === Number(userId)),
    };
  },
  getDictionary: () => {
    const dictionary: {
      genders: Set<string>;
      countries: Set<string>;
    } = {
      genders: new Set(),
      countries: new Set(),
    };

    mappedUserData.forEach((user) => {
      dictionary.genders.add(user.gender);
      dictionary.countries.add(user.country);
    });

    return dictionary;
  },
};
