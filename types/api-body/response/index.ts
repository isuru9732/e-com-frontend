import { TError } from "../error";
import { TPaging } from "../paging";

export type TApiResponse<T> = {
  data: T;
  error: TError;
  paging: TPaging;
};

