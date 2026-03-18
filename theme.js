import { createSystem, defaultConfig } from "@chakra-ui/react";

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Sora', sans-serif" },
        body: { value: "'Plus Jakarta Sans', sans-serif" },
      },
    },
  },
});

export default system;

