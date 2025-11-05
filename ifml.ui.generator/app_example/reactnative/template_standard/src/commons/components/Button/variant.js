export const BUTTON_VARIANTS = {
  "solid-neutral": {
    button: {
      colorScheme: "neutral",
    },
    text: {
      color: "custom.neutral-content",
    },
  },
  "solid-primary": {
    button: {},
    text: {
      color: "custom.primary-content",
    },
  },
  "solid-grey": {
    button: {
      colorScheme: "neutral:alpha.20",
    },
    text: {
      color: "custom.neutral",
    },
  },
  "solid-light": {
    button: {
      colorScheme: "neutral:alpha.10",
      _hover: {
        backgroundColor: "neutral:alpha.20",
      },
    },
    text: {
      color: "custom.neutral",
    },
  },
  "outline-primary": {
    button: {
      variant: "outline",
      colorScheme: "primary",
      borderColor: "custom.primary",
    },
    text: {
      color: "custom.primary",
    },
  },
  "outline-secondary": {
    button: {
      variant: "outline",
      colorScheme: "secondary",
      borderColor: "custom.secondary",
    },
    text: {
      color: "custom.secondary",
    },
  },
  "outline-grey": {
    button: {
      variant: "outline",
      colorScheme: "neutral:alpha.20",
      borderColor: "custom.neutral:alpha.20",
    },
    text: {
      color: "custom.neutral",
    },
  },
  text: {
    button: {
      variant: "ghost",
      colorScheme: "neutral",
    },
    text: {},
  },
  "text-link": {
    button: {
      variant: "ghost",
      colorScheme: "neutral",
    },
    text: {
      color: "custom.primary",
    },
  },
  error: {
    button: {
      variant: "outline",
      colorScheme: "custom.error",
      borderColor: "custom.error",
    },
    text: {
      color: "custom.error",
    },
  },
  "outline-danger": {
    button: {
      variant: "outline",
      colorScheme: "custom.error",
      borderColor: "custom.error",
    },
    text: {
      color: "custom.error",
    },
  },
};
