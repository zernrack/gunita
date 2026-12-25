import { z } from "zod";

export const databaseUrl = z.string().refine((value) => {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return (
    ["postgres:", "postgresql:"].includes(url.protocol) &&
    url.username.length > 0 &&
    url.hostname.length > 0 &&
    url.hostname !== "-" &&
    url.pathname.length > 1
  );
});
