"use server";
import { signUpHandler } from "@/utils/services/api";
import { TAuthrization } from "@/utils/types/api-responses-types";
import { TSignUpDataRequest } from "@/utils/types/auth-type";
import { cookies } from "next/headers";

export const signUpAction = async (
  prevState: TAuthrization,
  formData: FormData,
): Promise<TAuthrization> => {
  const dataObj: TSignUpDataRequest = {
    emailOrPhoneNumber: formData.get("emailOrPhoneNumber")?.toString() ?? "",
    password: formData.get("password")?.toString() ?? "",
    confirmPassword: formData.get("confirmPassword")?.toString() ?? "",
  };
  const response = await signUpHandler("/signUpUser", dataObj);
  console.log("register response ==>", response?.data)
  const cookiesStore = await cookies()
  cookiesStore.set(process.env.TOKEN_KEY?.toString() ?? "", response?.data?.token)
  if (response?.status == 201) {
    return { message: "successfully" };
  }
  return { message: "error" };
};
