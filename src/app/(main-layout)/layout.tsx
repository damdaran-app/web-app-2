import Footer from "@/components/Footer";
import HeaderWrapper from "@/components/HeaderWrapper";
import UserNetworkController from "@/components/root-controller/UserNetworkController";
import { getLandingReport } from "@/utils/services/api";
import { Metadata } from "next";
import { FC, ReactNode } from "react";

interface TProps {
  children: ReactNode;
}

export const metadata: Metadata = {
  icons: {
    icon: "/photos/logo.jpg"
  }
}

const MainLayout: FC<TProps> = async ({ children }) => {
  const response = await getLandingReport("/getLandingReport");
  return (
    <>
      <UserNetworkController>
        <HeaderWrapper />
        <div className="holder px-10 max-lg:px-0">
          {children}
        </div>
        <Footer success={response.success} message={response.message}/>ّ
      </UserNetworkController>
    </>
  );
};

export default MainLayout;
