import { IProduct } from "@/interface";
import { ProductService } from "@/service";
import { TApiResponse } from "@/types";
import { useEffect, useState } from "react";

export default function Home() {
  const productService = new ProductService();

  const [product, setProduct] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [pageNumber, setPageNumber] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);

  useEffect(() => {
    getProducts({ pageSize: pageSize, pageNumber: pageNumber });
  }, []);

  useEffect(() => {
    getProducts({ pageSize: pageSize, pageNumber: pageNumber });
  }, [pageSize, pageNumber]);

  const getProducts = (paging: { pageNumber: number; pageSize: number }) => {
    productService
      .getProducts({
        pageNumber: paging.pageNumber,
        pageSize: paging.pageSize,
      })
      .then((data: TApiResponse<IProduct[]>) => {
        setLoading(false);
        setProduct(data.data);
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  };

  return (
    <div className="container">
      <div>header</div>
      <div>
        <table>
          <thead>
            <th>ID</th>
            <th>NAME</th>
            <th>PRICE</th>
            <th>ACTION</th>
          </thead>
          <tbody>{/* render the TableBody> component and pass the data set */}</tbody>
        </table>
      </div>
      <div>Footer</div>
    </div>
  );
}
