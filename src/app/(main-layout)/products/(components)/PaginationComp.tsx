"use client";
import { CustomPagination } from "@/components";
import { useRouter, useSearchParams } from "next/navigation";
import { FC } from "react";

interface IProps {
  total: number;
  limit: number;
}

const PaginationComp: FC<IProps> = ({ total, limit }) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const pageParam = Number(searchParams.get("PageNumber"));
  const currentPage = pageParam > 0 ? pageParam : 1;

  const totalPages = Math.ceil(total / limit);

  const changePageHandler = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("PageNumber", page.toString());
    router.push(`products?${params}`);
  };

  console.log("totalPages ==>", totalPages)

  // ✅ وقتی فقط ۰ یا ۱ صفحه داریم
  if (totalPages <= 1) return null;

  return (
    <CustomPagination
      page={currentPage}
      total={totalPages}
      onChange={changePageHandler}
    />
  );
};

export default PaginationComp;
