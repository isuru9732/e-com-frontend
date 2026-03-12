import { EPayloadHeader } from "@/enum";

const fetchInterceptor = async (params: {
  url: string;
  defHeader?: EPayloadHeader | "";
  options: RequestInit;
}): Promise<Response> => {
  let defaultHeaders: any = {
    "Content-Type":
      params.defHeader === EPayloadHeader.FORM_DATA
        ? EPayloadHeader.FORM_DATA
        : EPayloadHeader.JSON,
  };

  const modifiedOptions: RequestInit = {
    ...params.options,
    headers: {
      ...defaultHeaders,
      ...(params.options?.headers || {}),
    },
  };

  try {
    const response = await fetch(params.url, modifiedOptions);
    return response;
  } catch (error) {
    throw error;
  }
};

export default fetchInterceptor;
