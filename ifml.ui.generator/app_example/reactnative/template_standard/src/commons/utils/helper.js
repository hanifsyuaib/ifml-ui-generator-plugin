export const isOdd = (num) => {
  return num % 2 === 1;
};

export const ConditionalWrapper = ({ children, condition, wrapper }) => {
  return condition ? wrapper(children) : children;
};

export const parseURL = (url, params) => {
  const paramClean = Object.entries(params)
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
  return `${url}?${paramClean}`;
};
