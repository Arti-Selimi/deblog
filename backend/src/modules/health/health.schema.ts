export const healthSchema = {
  response: {
    200: {
      type: "object",
      properties: {
        status: { type: "string" },
      },
      required: ["status"],
    },
  },
};
