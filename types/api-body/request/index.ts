import { TPaging } from "../paging";

export type TApiRequest<T> = {
  data: T;
  paging?: TPaging;
};
