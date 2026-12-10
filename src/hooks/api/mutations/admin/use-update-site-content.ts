/* eslint-disable @typescript-eslint/no-explicit-any */
import type { AxiosError } from "axios";

import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateAdminSiteContent } from "@/api-req/site-content";
import { SITE_CONTENT_LABELS } from "@/constants/site-content";
import { validationStatus } from "@/lib/config";

export const useUpdateSiteContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminSiteContent,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["dashboard", "site-content"] });
      toast.success("Saved!", {
        id: "success",
        description: `${SITE_CONTENT_LABELS[variables.key]} updated.`,
        position: "top-center",
      });
    },
    onError: (error: AxiosError<any>) => {
      if (error?.response && error.response.status < 500) {
        return toast.error(validationStatus(error.response.status), {
          id: "error",
          description: error.response?.data?.error?.message,
          position: "top-center",
        });
      }
      return toast.error("Something Wrong!", {
        id: "error",
        description: "Please try again later!",
        position: "top-center",
      });
    },
  });
};
