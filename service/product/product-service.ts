import { IProduct } from "@/interface";
import { TApiResponse } from "@/types";
import fetchInterceptor from "@/util/interceptor";

export class ProductService {
  getProducts = async (paging: {
    pageNumber: number;
    pageSize: number;
  }): Promise<TApiResponse<any>> => {
    try {
      const response = await fetchInterceptor({
        url: `${process.env.NEXT_PUBLIC_API_URL}/product?page=${paging.pageNumber}&size=${paging.pageSize}`,
        options: {
          method: "GET",
        },
      });

      const data: TApiResponse<IProduct[]> = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching application details:", error); // Optional: Add error logging for better debugging
      throw error;
    }
  };
}
