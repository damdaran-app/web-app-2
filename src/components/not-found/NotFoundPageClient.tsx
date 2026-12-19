"use client";
import React from "react";
import nofoundSvg from "../../assets/photos/404-illustration-transparent.svg";
import CustomBtn from "../CustomBtn";
import { useRouter } from "next/navigation";

const NotFoundPageClient = () => {
    const router = useRouter()
  return (
    <div className="w-full h-screen bg-white flex flex-col items-center justify-center">
      <div className="items-controller relative flex flex-col items-center">
        <img
          src={nofoundSvg.src}
          alt=""
          className="w-[800px] h-[500px] max-md:w-full"
        />
        <p className="w-full text-center absolute bottom-20 text-2xl max-md:text-xl max-md:bottom-28 max-sm:bottom-40">
          صفحه یافت نشد
        </p>
        <p className="w-full text-center absolute text-xl bottom-10 max-md:text-xs max-md:bottom-20 max-sm:bottom-36">
          مطمئن شوید آدرس درست است و صفحه جابه جا نشده است
        </p>
        <CustomBtn
          text="بازگشت به خانه"
          className="bg-black text-white py-2 px-8 rounded-2xl cursor-pointer relative top-6 max-md:top-0 max-sm:-top-20"
          onClick={() => router.push("/")}
        />
      </div>
    </div>
  );
};

export default NotFoundPageClient;
