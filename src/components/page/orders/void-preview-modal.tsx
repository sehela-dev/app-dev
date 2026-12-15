/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { useGetVoidPreview } from "@/hooks/api/queries/admin/orders";
import { formatCurrency } from "@/lib/helper";
import { Badge } from "@/components/ui/badge";
import { formatVoidBlockerReasons, useCommitVoidTrx } from "@/hooks/api/mutations/admin";
import { Input } from "@/components/ui/input";
import { IVoidPreviewData } from "@/types/orders.interface";
import { useAdminPermission } from "@/hooks/use-role-access";
import type { AxiosError } from "axios";

export interface TransactionVoidDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: (reason: string, disposition: string) => void;
  isDisabled?: boolean;

  trxId: string;
  refetchOrders: () => void;
}

// Info admin: bahasa bisnis non-teknis (tanpa istilah DB/endpoint/status gateway).
const DISPOSITION_META: Record<string, { title: string; desc: string }> = {
  refund_not_required: {
    title: "Tidak perlu kembalikan uang",
    desc: "Uang tidak dibalikkan — paket gratis / voucher 100%, salah input, customer setuju hangus, atau kredensial gratis.",
  },
  refunded_externally: {
    title: "Sudah dikembalikan manual di luar aplikasi",
    desc: "Uang sudah dibalikkan manual (transfer / cash / EDC). Sistem hanya mencatat, tidak memproses refund otomatis.",
  },
};

const dispositionText = (disp: string) => DISPOSITION_META[disp] ?? { title: disp.replace(/_/g, " "), desc: "" };

export const TransactionVoidDialog = ({ isOpen, onClose, onConfirm, isDisabled = false, trxId, refetchOrders }: TransactionVoidDialogProps) => {
  const { isManager } = useAdminPermission();
  const [step, setStep] = useState<"preview" | "reason">("preview");
  const [reason, setReason] = useState("");
  const [selectedDisposition, setSelectedDisposition] = useState("refunded_externally");
  const [externalRefrence, setExternalRefrence] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { data, isLoading, refetch } = useGetVoidPreview(trxId);

  const { mutateAsync, isPending } = useCommitVoidTrx();

  const payment = data?.data?.payment || {};
  const blockers = data?.data?.blockers ?? [];
  const canVoid = data?.data?.possible === true && blockers.length === 0;

  const handleProceedToReason = () => {
    if (!isManager || !canVoid) return;
    setSubmitError(null);
    setStep("reason");
  };

  const handleSubmitVoid = async () => {
    if (!isManager) return;
    if (step === "reason" && !canVoid) {
      setSubmitError("Transaksi ini tidak dapat di-void.");
      setStep("preview");
      return;
    }
    try {
      if (step === "reason") {
        setSubmitError(null);
        const payload = {
          preview_token: data?.data?.preview_token as string,
          reason: reason.trim(),
          financial_disposition: selectedDisposition,
          ...(selectedDisposition === "refunded_externally" ? { external_refrence: externalRefrence as string } : null),
        };
        const res = await mutateAsync({ id: trxId, payload });
        if (res) {
          refetchOrders();
          handleClose();
        }
      } else {
        if (reason.trim() && onConfirm) {
          onConfirm(reason, selectedDisposition);
          resetForm();
        }
      }
    } catch (error) {
      const response = (error as AxiosError<{ error?: { code?: string; message?: string; details?: { blockers?: { code?: string; message?: string }[] } } }>)
        ?.response;
      const apiError = response?.data?.error;
      const blockerReasons = formatVoidBlockerReasons(apiError?.details?.blockers);
      const errorText = blockerReasons || (apiError?.code && apiError?.message ? `${apiError.code}: ${apiError.message}` : apiError?.message);
      if (response?.status === 422 || apiError?.code === "VOID_NOT_ALLOWED") {
        setSubmitError(errorText || "Transaksi tidak dapat di-void.");
        setStep("preview");
        void refetch();
        return;
      }
      setSubmitError(errorText || "Transaksi gagal di-void. Silakan coba lagi.");
    }
  };

  const resetForm = () => {
    setStep("preview");
    setReason("");
    setExternalRefrence("");
    setSelectedDisposition("refunded_externally");
    setSubmitError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="min-w-[55vw] max-h-[90vh] overflow-y-auto">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-brand-500">
            {step === "preview" ? "Pratinjau Pembatalan (Void) Transaksi" : "Konfirmasi Alasan Void"}{" "}
            {data?.data?.possible ? <Badge>Bisa di-void</Badge> : <Badge variant={"destructive"}>Tidak bisa di-void</Badge>}
          </AlertDialogTitle>
        </AlertDialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center py-6">
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            <div className="space-y-6 py-4">
              {submitError && (
                <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                  {submitError}
                </p>
              )}
              {step === "preview" ? (
                <PreviewStep data={data} payment={payment} selectedDisposition={selectedDisposition} onDispositionChange={setSelectedDisposition} />
              ) : (
                <ReasonStep
                  reason={reason}
                  onReasonChange={setReason}
                  selectedDisposition={selectedDisposition}
                  onDispositionChange={setSelectedDisposition}
                  data={data}
                  payment={payment}
                  externalRefrence={externalRefrence}
                  onExternalRefrenceChange={setExternalRefrence}
                />
              )}
            </div>

            <AlertDialogFooter>
              <div className="flex flex-row w-full gap-2.5">
                <div className="w-full">
                  <Button type="button" variant="secondary" className="w-full" onClick={step === "preview" ? handleClose : () => setStep("preview")}>
                    {step === "preview" ? "Batal" : "Kembali"}
                  </Button>
                </div>
                <div className="w-full">
                  <Button
                    type="button"
                    variant="destructive"
                    className="w-full"
                    onClick={step === "preview" ? handleProceedToReason : handleSubmitVoid}
                    disabled={
                      !isManager ||
                      isDisabled ||
                      isPending ||
                      !canVoid ||
                      (step === "reason" && !reason.trim())
                    }
                  >
                    {isPending && step === "reason" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {step === "preview" ? "Lanjut ke Void" : isPending ? "Memproses..." : "Konfirmasi Void"}
                  </Button>
                </div>
              </div>
            </AlertDialogFooter>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
};

interface PreviewStepProps {
  data?: {
    data: IVoidPreviewData;
  };
  payment: any;
  selectedDisposition: string;
  onDispositionChange: (value: string) => void;
}

const PreviewStep = ({ data, payment, selectedDisposition, onDispositionChange }: PreviewStepProps) => {
  return (
    <>
      {/* Amount Summary */}
      <div className="bg-muted/50 rounded-lg p-4 border">
        <p className="text-sm text-muted-foreground">Nominal Transaksi</p>
        <p className="text-3xl font-bold mt-1">IDR {payment.gross_amount_idr?.toLocaleString("id-ID")}</p>
        <p className="text-xs text-muted-foreground mt-2">{payment.order_id}</p>
      </div>

      {/* Blockers */}
      {(data?.data.blockers?.length ?? 0) > 0 && (
        <div className="border-l-4 border-red-500 bg-red-500/10 rounded p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-red-900">Kendala</h4>
              <ul className="mt-2 space-y-1 text-sm text-red-800">
                {data?.data.blockers?.map((b, i) => (
                  <li key={i} className="flex flex-row items-start gap-2">
                    •
                    <div>
                      <p className="text-md font-semibold">{b.code}</p>
                      <p className="text-sm font-normal">{b.message}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Warnings */}
      {(data?.data.warnings?.length ?? 0) > 0 && (
        <div className="border-l-4 border-yellow-500 bg-yellow-500/10 rounded p-4">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-900">Peringatan</h4>
              <ul className="mt-2 space-y-1 text-sm text-yellow-800">
                {data?.data.warnings?.map((w, i) => (
                  <li key={i} className="flex flex-row items-start gap-2">
                    •
                    <div>
                      <p className="text-md font-semibold">{w.code}</p>
                      <p className="text-sm font-normal">{w.message}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Effects Sections */}
      <div className="space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> Dampak
        </h3>

        {/* Payment Status */}
        <EffectSection title="Status Pembayaran">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Dari:</span>
              <span className="font-medium capitalize">{data?.data.effects?.payment?.from_status}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Ke:</span>
              <span className="font-medium capitalize text-red-600">{data?.data.effects?.payment?.to_status}</span>
            </div>
          </div>
        </EffectSection>

        {/* Refund */}
        <EffectSection title="Proses Refund">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Nominal:</span>
              <span className="font-medium">{formatCurrency(data?.data.effects?.refund?.amount_idr)}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Jenis:</span>
              <span className="font-medium capitalize">{data?.data.effects?.refund?.refund_type?.replace(/_/g, " ")}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-medium text-emerald-600 uppercase">{data?.data.effects?.refund?.status}</span>
            </div>
          </div>
        </EffectSection>

        {/* Packages */}
        {(data?.data.effects?.packages?.length ?? 0) > 0 && (
          <EffectSection title={`Penyesuaian Paket (${data?.data.effects?.packages?.length})`}>
            {data?.data.effects?.packages?.map((pkg: any, i: number) => (
              <div key={i} className="text-sm space-y-1">
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-medium capitalize">{pkg.to_status}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Perubahan Saldo:</span>
                  <span className="font-medium">
                    {pkg.ledger_adjustment > 0 ? "+" : ""}
                    {pkg.ledger_adjustment}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Pembelian Awal:</span>
                  <span className="font-medium">{pkg.root_purchase ? "Ya" : "Tidak"}</span>
                </div>
              </div>
            ))}
          </EffectSection>
        )}
      </div>

      {/* Financial Disposition */}
      {data?.data.financial_disposition?.required && (
        <div className="border rounded-lg p-4 space-y-3">
          <h4 className="font-semibold">Penanganan dana wajib dipilih</h4>
          <p className="text-sm text-muted-foreground">
            Bagaimana penanganan dana sebesar {formatCurrency(data?.data.financial_disposition?.amount_idr)}?
          </p>
          <div className="space-y-2">
            {data?.data.financial_disposition?.allowed_dispositions?.map((disp: string) => {
              const meta = dispositionText(disp);
              return (
                <label key={disp} className="flex items-start gap-3 p-3 border rounded hover:bg-muted cursor-pointer">
                  <input
                    type="radio"
                    name="disposition"
                    value={disp}
                    checked={selectedDisposition === disp}
                    onChange={(e) => onDispositionChange(e.target.value)}
                    className="w-4 h-4 mt-1"
                  />
                  <span className="flex flex-col gap-1">
                    <span className="font-medium text-sm">{meta.title}</span>
                    {meta.desc ? <span className="text-xs text-muted-foreground leading-relaxed">{meta.desc}</span> : null}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

interface ReasonStepProps {
  reason: string;
  onReasonChange: (value: string) => void;
  selectedDisposition: string;
  onDispositionChange: (value: string) => void;
  data: any;
  payment: any;
  externalRefrence: string;
  onExternalRefrenceChange: (value: string) => void;
}

const ReasonStep = ({
  reason,
  onReasonChange,
  selectedDisposition,
  onDispositionChange,
  data,
  payment,
  externalRefrence,
  onExternalRefrenceChange,
}: ReasonStepProps) => {
  return (
    <>
      <div className="space-y-4">
        <div>
          <label htmlFor="reason" className="block text-sm font-semibold mb-2">
            Alasan void
          </label>
          <Textarea
            id="reason"
            value={reason}
            onChange={(e) => onReasonChange(e.target.value.slice(0, 500))}
            placeholder="Tulis alasan pembatalan transaksi ini..."
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">{reason.length}/500 karakter</p>
        </div>

        {data?.data.financial_disposition?.required && (
          <div className="border rounded-lg p-4 space-y-3">
            <h4 className="font-semibold">Penanganan dana</h4>
            <div className="space-y-2">
              {data?.data.financial_disposition?.allowed_dispositions?.map((disp: string) => {
                const meta = dispositionText(disp);
                return (
                  <label key={disp} className="flex items-start gap-3 p-3 border rounded hover:bg-muted cursor-pointer">
                    <input
                      type="radio"
                      name="disposition"
                      value={disp}
                      checked={selectedDisposition === disp}
                      onChange={(e) => onDispositionChange(e.target.value)}
                      className="w-4 h-4 mt-1"
                    />
                    <span className="flex flex-col gap-1">
                      <span className="font-medium text-sm">{meta.title}</span>
                      {meta.desc ? <span className="text-xs text-muted-foreground leading-relaxed">{meta.desc}</span> : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
        {selectedDisposition === "refunded_externally" && (
          <div>
            <label htmlFor="reason" className="block text-sm font-semibold mb-2">
              Kode referensi
            </label>
            <Input
              id="external-refrence"
              value={externalRefrence}
              onChange={(e) => onExternalRefrenceChange(e.target.value.slice(0, 500))}
              placeholder="Isi kode/bukti refund manual jika ada..."
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">{externalRefrence.length}/500 karakter</p>
          </div>
        )}

        <div className="bg-muted/50 rounded-lg p-3 text-sm">
          <p className="text-muted-foreground">
            Tindakan ini akan membatalkan (void) order {payment.order_id} sebesar IDR {payment.gross_amount_idr?.toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </>
  );
};

interface EffectSectionProps {
  title: string;
  children: React.ReactNode;
}

const EffectSection = ({ title, children }: EffectSectionProps) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="border rounded-lg overflow-hidden">
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-between p-3 hover:bg-muted/50 transition-colors">
        <span className="font-medium text-sm">{title}</span>
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {expanded && <div className="px-3 pb-3 border-t bg-muted/20">{children}</div>}
    </div>
  );
};
