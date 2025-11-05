export const generateThemeColor = (theme) => {
  const themeEntries = Object.fromEntries(
    Object.entries(theme).map(([name, color]) => [
      name,
      {
        50: color,
        100: color,
        200: color,
        300: color,
        400: color,
        500: color,
        600: color,
        700: color,
        800: color,
        900: color,
      },
    ])
  );
  return {
    colors: {
      custom: theme,
      ...themeEntries,
    },
  };
};
