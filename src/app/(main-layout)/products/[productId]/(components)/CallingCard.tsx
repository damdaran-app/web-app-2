"use client";
import { DateIcon, MobileIcon, TimeIcon } from "@/assets/icons";
import { CustomBtn } from "@/components";
import { FC, useEffect, useState } from "react";
import userPic from "../../../../../assets/photos/user.png";
import { ModalStore } from "@/utils/store";
import { copyText } from "@/utils/hook/copyText";
import CustomModal from "@/components/modal/CustomModal";
import { motion } from "framer-motion";

interface TProps {
  image: string;
  title: string;
  desc: string;
  date: string;
  time: string;
  phoneNumber: string;
}

const CallingCard: FC<TProps> = ({
  image,
  title,
  desc,
  date,
  time,
  phoneNumber,
}) => {
  const { isOpen, change } = ModalStore();
  const [copyStatus, setCopyStatus] = useState<boolean>(false);

  useEffect(() => {
    change(false);
  }, []);

  const handleCopyPhoneNumber = async () => {
    const result = await copyText("09112800689");
    result ? setCopyStatus(true) : setCopyStatus(false);
    setTimeout(() => {
      change(false);
      setCopyStatus(false);
    }, 2000);
  };

  return (
    <div className="calling-card h-full w-full bg-white rounded-2xl p-4">
      <div className="imag-control w-full h-2/4 flex justify-center items-center">
        <img
          src={image && image != "" ? image : userPic.src}
          width={400}
          height={400}
          alt=""
          className="w-[120px] h-[120px] border rounded-[50%]"
        />
      </div>
      <div className="text-control flex flex-col items-center gap-3.5 mt-3">
        <h1 className="title">{title}</h1>
        <h3 className="desc max-md:text-center">{desc}</h3>
        <CustomBtn
          text=""
          className="flex justify-center items-center gap-2.5 bg-dark py-4 px-2 w-full rounded-2xl cursor-pointer"
          onClick={() => change(true)}
        >
          <MobileIcon size={20} color="text-yellow" />
          <span className="text-yellow">{` تماس با ${phoneNumber} `}</span>
        </CustomBtn>
        <div className="date-and-time-control w-full flex justify-between mt-1">
          <div className="date-item-control flex items-center gap-1">
            <DateIcon size={18} />
            <span className="text-[15px] text-gray">{date}</span>
          </div>
          <div className="time-item-control flex items-center gap-1">
            <TimeIcon size={18} />
            <span className="text-[15px] text-gray">{time}</span>
          </div>
        </div>
      </div>
      <CustomModal
        isOpen={isOpen}
        toggel={() => {
          change(false);
        }}
        className="bg-black"
      >
        <div className="w-full flex flex-col gap-3 items-center">
          <p className="text-[22px] text-black mt-4 max-sm:text-lg">
            شماره تماس مشاوره : 09112800689
          </p>
          {copyStatus ? (
            <motion.button
              className="text-black text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              شماره کپی شد
            </motion.button>
          ) : (
            <CustomBtn
              text={copyStatus ? "" : "جهت کپی کردن شماره کلیک کنید"}
              className="text-[14px] bg-black text-yellow rounded-xl cursor-pointer mt-3"
              onClick={() => handleCopyPhoneNumber()}
            />
          )}
        </div>
      </CustomModal>
    </div>
  );
};

export default CallingCard;
