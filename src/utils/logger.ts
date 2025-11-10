export const log = (message: string, type: "info" | "error" = "info"): void => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${type.toUpperCase()}]: ${message}`);
};
