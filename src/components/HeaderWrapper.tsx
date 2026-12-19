import { getLandingReport } from "@/utils/services/api";
import Header from "./Header";
import { cookies } from "next/headers";

const HeaderWrapper = async () => {
  const response = await getLandingReport("/getLandingReport");
  const cookiesStore = await cookies()
  const token = cookiesStore.get(process.env.TOKEN_KEY?.toString() ?? "")?.value ?? ""
  if (response.success && response.data) {
    return <Header data={response.data} token={token}/>;
  } else {
    return <></>;
  }
};

export default HeaderWrapper;
