export const TableUserHeaderAvatar = () => {
  return <h3 className="text-left">avatar</h3>;
};

export const TableUserHeaderFullName = () => {
  return <h3>full name</h3>;
};

export const TableUserHeaderEmail = () => {
  return <h3>email</h3>;
};

export const TableUserCellAvatar = ({ value }: { value: string }) => {
  return <img src={value} alt="avatar" className="size-5 rounded-full" />;
};

export const TableUserCellFullName = ({ value }: { value: string }) => {
  return <span>{value}</span>;
};

export const TableUserCellEmail = ({ value }: { value: string }) => {
  return <span>{value}</span>;
};
