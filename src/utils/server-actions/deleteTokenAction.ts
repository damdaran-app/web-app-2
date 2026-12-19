"use server";
import { cookies } from "next/headers";

export const deleteTokenAction = async (prevState: {
  message: "" | "deleted";
}): Promise<{ message: "" | "deleted" }> => {
  const cookieStore = await cookies();
  cookieStore.delete(process.env.TOKEN_KEY ?? "");
  return {
    message: "deleted",
  };
};
