import React from "react";

import { useUserInfo } from "../hooks/useUserInfo";

export const UserInfo = () => {
  const { user } = useUserInfo();

  if (!user) return <div>User not found</div>;

  return (
    <div className="flex w-full items-start gap-8 border border-gray-200 rounded-md p-4  max-md:flex-col  max-md:items-center max-md:gap-3">
      <div className=" shrink-0">
        <img src={user.avatar} alt="avatar" className="size-40 rounded-full" />
      </div>
      <div className="flex flex-col gap-4 items-start justify-start max-lg:text-xs max-md:items-center">
        <h1>{user.fullName}</h1>

        <div className="grid grid-cols-2 gap-[8px_32px] items-start justify-start text-left max-sm:grid-cols-1">
          <p>Email: {user.email}</p>
          <p>Gender: {user.gender}</p>
          <p>Country: {user.country}</p>
          <p>City: {user.city}</p>
          <p>State: {user.state}</p>
          <p>Post Code: {user.postCode}</p>
          <p>Street: {user.street}</p>
          <p>Street Number: {user.streetNumber}</p>
        </div>
      </div>
    </div>
  );
};
