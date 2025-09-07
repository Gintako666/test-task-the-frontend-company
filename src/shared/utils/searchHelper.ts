export type SearchParams = {
  [key: string]: string | string[] | number | number[] | null;
};

export function getSearchWith(
  currentParams: URLSearchParams,
  paramsToUpdate: SearchParams,
): string {
  const newParams = new URLSearchParams(currentParams);

  Object.entries(paramsToUpdate).forEach(([key, value]) => {
    if (!value) {
      newParams.delete(key);
    } else if (Array.isArray(value)) {
      newParams.delete(key);

      if (value.length === 0) {
        return;
      }

      value.forEach((part) => {
        if (part) {
          newParams.append(key, `${part}`);
        }
      });
    } else {
      newParams.set(key, `${value}`);
    }
  });

  const returnParams = newParams.toString();

  return returnParams;
}
