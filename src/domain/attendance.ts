export const isRegistered = (list: string[], name: string) =>
  list.some((x) => x.toLowerCase() === name.trim().toLowerCase());
