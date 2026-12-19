"use client";
import { CustomBtn } from "@/components";
import { setUrl } from "@/utils/hook/useSetUrl";
import { useRouter, useSearchParams } from "next/navigation";
import { FC, useEffect, useState } from "react";

interface TProps {
  limit: number;
  totalCount: number;
  filterTotalCount: number;
}

const ChangeLimitComp: FC<TProps> = ({
  limit,
  totalCount,
  filterTotalCount,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [limitChange, setLimitChange] = useState<number>(Number(limit));

  useEffect(() => {
    setUrl({
      useRouter: router,
      useSearchParams: searchParams,
      data: [{ name: "RowsOfPage", value: limitChange.toString() }],
    });
  }, [limitChange, router, searchParams]);

  if (+limit == 8) {
    return (
      <CustomBtn
        text="نمایش بیشتر"
        onClick={() => setLimitChange(limit + 8)}
        className="border border-solid border-border rounded-3xl cursor-pointer mt-12"
      />
    );
  } else {
    if (filterTotalCount < totalCount) {
      return (
        <div
          className="btn-control border border-solid border-border rounded-3xl
          cursor-pointer flex items-center overflow-hidden mt-12"
        >
          <button
            className="text-black py-2 px-3.5 cursor-pointer
          hover:bg-black hover:text-white transition-all"
            onClick={() => setLimitChange(limit - 8)}
          >
            نمایش کمتر
          </button>
          <hr className="w-[1px] h-full border-none outline-none bg-black" />
          <button
            className="text-black py-2 px-3.5 cursor-pointer
          hover:bg-black hover:text-white transition-all"
            onClick={() => setLimitChange(limit + 8)}
          >
            نمایش بیشتر
          </button>
        </div>
      );
    } else {
      return (
        <CustomBtn
          text="نمایش کمتر"
          onClick={() => setLimitChange(limit - 8)}
          className="border border-solid border-border rounded-3xl cursor-pointer mt-12"
        />
      );
    }
  }
};

export default ChangeLimitComp;
