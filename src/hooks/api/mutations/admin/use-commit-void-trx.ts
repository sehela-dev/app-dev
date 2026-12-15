/* eslint-disable @typescript-eslint/no-explicit-any */
import type { AxiosError } from "axios";

import { toast } from "sonner";
import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";

import { validationStatus } from "@/lib/config";
import { commitVoidTrx } from "@/api-req";

export const useCommitVoidTrx = () => {
  const config = useConfig();

  return useMutation({
    mutationFn: commitVoidTrx,
    ...config,
  });
};

export const formatVoidBlockerReasons = (blockers?: { code?: string; message?: string }[]) =>
  (blockers ?? [])
    .map((blocker) => [blocker.code, blocker.message].filter(Boolean).join(": "))
    .filter(Boolean)
    .join("\n");

const useConfig = () => {
  const onError = useCallback((error: AxiosError<any>) => {
    console.log(error);
    if (error?.response && error?.response?.status < 500) {
      const apiError = error.response.data?.error;
      const blockers = Array.isArray(apiError?.details?.blockers) ? apiError.details.blockers : [];
      const blockerReasons = formatVoidBlockerReasons(blockers);
      const fallback = apiError?.code && apiError?.message ? `${apiError.code}: ${apiError.message}` : apiError?.message;
      return toast.error(
        apiError?.code === "VOID_NOT_ALLOWED" ? "Void tidak dapat dilakukan" : validationStatus(error.response.status),
        {
          id: "error",
          description: blockerReasons || fallback || validationStatus(error.response.status),
          position: "top-center",
        },
      );
    }
    return toast.error("Something Wrong!", {
      id: "error",
      description: "Please try again later!",
      position: "top-center",
    });
  }, []);

  const onSuccess = useCallback((data: any) => {
    toast.success("Berhasil!", {
      id: "sucess",
      description: "Transaksi berhasil di-void!",
      position: "top-center",
    });
  }, []);

  return { onError, onSuccess };
};
