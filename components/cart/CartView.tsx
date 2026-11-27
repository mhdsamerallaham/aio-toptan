"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { config } from "@/config";
import { useCart } from "@/components/cart/CartProvider";
import { ProductImage } from "@/components/ProductImage";
import { QuantityStepper } from "@/components/QuantityStepper";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  TrashIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { formatTL, quantityText } from "@/lib/catalog";
import { createPersistentStore, useHydrated } from "@/lib/persistent-store";
import { buildWhatsAppOrder, type CustomerInfo } from "@/lib/whatsapp";
import { isWhatsappPlaceholder } from "@/lib/whatsapp-link";
import { t, vatText } from "@/data/texts";

const emptyCustomer: CustomerInfo = {
  business: "",
  name: "",
  phone: "",
  address: "",
  note: "",
};

const customerStore = createPersistentStore<CustomerInfo>(
  "aio-toptan-musteri-v1",
  emptyCustomer,
  (raw) => {
    if (!raw || typeof raw !== "object") return emptyCustomer;
    const r = raw as Record<string, unknown>;
    return {
      business: typeof r.business === "string" ? r.business : "",
      name: typeof r.name === "string" ? r.name : "",
      phone: typeof r.phone === "string" ? r.phone : "",
      address: typeof r.address === "string" ? r.address : "",
      note: typeof r.note === "string" ? r.note : "",
    };
  }
);

type Errors = Partial<Record<"business" | "name" | "phone", string>>;

function validateCustomer(c: CustomerInfo): Errors {
  const errors: Errors = {};
  if (!c.business.trim()) errors.business = t.form.required;
  if (!c.name.trim()) errors.name = t.form.required;
  const digits = c.phone.replace(/\D/g, "");
  if (!c.phone.trim()) errors.phone = t.form.required;
  else if (digits.length < 10) errors.phone = t.form.phoneInvalid;
  return errors;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback below */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function CartView() {
  const { lines, total, remove, clear } = useCart();
  const customer = customerStore.useValue();
  const hydrated = useHydrated();

  const [errors, setErrors] = useState<Errors>({});
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [wasTruncated, setWasTruncated] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "err">("idle");
  const [confirmClear, setConfirmClear] = useState(false);

  const missingTL = Math.max(0, config.MIN_ORDER_TL - total);
  const meetsMinimum = missingTL === 0 && lines.length > 0;

  const payload = useMemo(
    () => buildWhatsAppOrder(customer, lines, total),
    [customer, lines, total]
  );

  const updateField = (field: keyof CustomerInfo, value: string) => {
    customerStore.set((prev) => ({ ...prev, [field]: value }));
    if (field === "business" || field === "name" || field === "phone") {
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    setFormNotice(null);
  };

  const handleSend = async () => {
    if (!meetsMinimum) return;
    const errs = validateCustomer(customer);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setFormNotice(t.form.fixErrors);
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }

    setErrors({});
    setFormNotice(null);

    if (payload.truncated) {
      await copyText(payload.fullMessage);
      setWasTruncated(true);
    } else {
      setWasTruncated(false);
    }

    window.open(payload.url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const handleCopy = async () => {
    const ok = await copyText(payload.fullMessage);
    setCopyState(ok ? "ok" : "err");
    setTimeout(() => setCopyState("idle"), 3000);
  };

  const handleClear = () => {
    clear();
    setSent(false);
    setWasTruncated(false);
    setConfirmClear(false);
  };

  if (!hydrated) {
    return <p className="py-16 text-center text-sm text-murekkep/70">{t.cart.loading}</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-card">
        <p className="text-lg font-semibold text-bordo">{t.cart.empty}</p>
        <Link
          href="/urunler"
          className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-bordo px-6 text-sm font-semibold text-krem transition hover:bg-bordo-light"
        >
          {t.cart.emptyCta}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const progress = Math.min(100, Math.round((total / config.MIN_ORDER_TL) * 100));

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* SOL: SEPET KALEMLERİ */}
      <section className="space-y-4 lg:col-span-7" aria-label="Sepet ürünleri">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-murekkep/75">{t.cart.itemCount(lines.length)}</p>
          <Link
            href="/urunler"
            className="text-sm font-semibold text-bordo underline-offset-4 hover:underline"
          >
            {t.cart.continue}
          </Link>
        </div>

        <ul className="space-y-3">
          {lines.map(({ product, packs, lineTotal }) => (
            <li
              key={product.slug}
              className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-card sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-3.5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-krem">
                  <ProductImage product={product} sizes="80px" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-base font-semibold text-murekkep">{product.name}</h2>
                  <p className="mt-0.5 text-xs text-murekkep/70">
                    {product.packLabel} · {formatTL(product.packPrice)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-bordo">
                    {packs} paket ({quantityText(product, packs)})
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-bordo/10 pt-3 sm:w-auto sm:border-0 sm:pt-0">
                <div className="w-36">
                  <QuantityStepper slug={product.slug} name={product.name} compact />
                </div>
                <div className="min-w-[5.5rem] text-right">
                  <p className="text-xs text-murekkep/60">{t.cart.lineTotal}</p>
                  <p className="text-base font-bold text-bordo">{formatTL(lineTotal)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => remove(product.slug)}
                  aria-label={t.cart.removeAria(product.name)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-murekkep/60 transition hover:bg-kirmizi/10 hover:text-kirmizi"
                >
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* TOPLAM VE MİNİMUM SİPARİŞ */}
        <div className="rounded-2xl bg-white p-5 shadow-card">
          <div className="flex items-baseline justify-between">
            <span className="text-base font-semibold text-murekkep">{t.cart.total}</span>
            <span className="text-2xl font-bold text-bordo">{formatTL(total)}</span>
          </div>
          <p className="mt-1 text-xs text-murekkep/70">{vatText}</p>

          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-krem">
              <div
                className={`h-full rounded-full transition-all ${
                  meetsMinimum ? "bg-emerald-600" : "bg-kirmizi"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
            {meetsMinimum ? (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckIcon className="h-4 w-4" />
                {t.cart.minOrderOk}
              </p>
            ) : (
              <p className="mt-2 text-sm font-medium text-kirmizi" role="status">
                {t.cart.minOrderMissing(missingTL)}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SAĞ: MÜŞTERİ FORMU + WHATSAPP */}
      <section className="rounded-2xl bg-white p-5 shadow-card sm:p-6 lg:col-span-5" aria-labelledby="form-baslik">
        <h2 id="form-baslik" className="text-lg font-bold text-bordo">
          {t.form.title}
        </h2>

        <form
          className="mt-4 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          noValidate
        >
          <Field
            id="field-business"
            label={t.form.business}
            required
            value={customer.business}
            onChange={(v) => updateField("business", v)}
            error={errors.business}
            autoComplete="organization"
            placeholder="Örn. Moda Kafe"
          />
          <Field
            id="field-name"
            label={t.form.name}
            required
            value={customer.name}
            onChange={(v) => updateField("name", v)}
            error={errors.name}
            autoComplete="name"
            placeholder="Örn. Ahmet Yılmaz"
          />
          <Field
            id="field-phone"
            label={t.form.phone}
            type="tel"
            required
            value={customer.phone}
            onChange={(v) => updateField("phone", v)}
            error={errors.phone}
            autoComplete="tel"
            placeholder="05XX XXX XX XX"
          />
          <Field
            id="field-address"
            label={t.form.address}
            value={customer.address}
            onChange={(v) => updateField("address", v)}
            autoComplete="street-address"
            placeholder="İlçe / mahalle veya açık adres"
          />
          <div>
            <label htmlFor="field-note" className="block text-sm font-medium text-murekkep">
              {t.form.note}{" "}
              <span className="font-normal text-murekkep/60">({t.form.optional})</span>
            </label>
            <textarea
              id="field-note"
              rows={2}
              value={customer.note}
              onChange={(e) => updateField("note", e.target.value)}
              placeholder="Örn. Salı sabah 09:00 teslim"
              className="mt-1.5 w-full rounded-xl border-0 bg-krem-light px-3.5 py-2.5 text-base text-murekkep ring-1 ring-bordo/15 placeholder:text-murekkep/45 focus:outline-none focus:ring-2 focus:ring-bordo sm:text-sm"
            />
          </div>

          {formNotice && (
            <p className="rounded-xl bg-kirmizi/10 px-3.5 py-2.5 text-sm font-medium text-kirmizi" role="alert">
              {formNotice}
            </p>
          )}

          {payload.truncated && !sent && (
            <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 ring-1 ring-amber-200">
              {t.whatsapp.tooLongPreview}
            </p>
          )}

          <div className="space-y-2.5 pt-1">
            <button
              type="submit"
              disabled={!meetsMinimum}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1f7a44] px-5 text-sm font-semibold text-white shadow-card transition hover:bg-[#196638] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-murekkep/20 disabled:text-murekkep/50 disabled:shadow-none"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t.whatsapp.send}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-krem px-4 text-sm font-semibold text-bordo transition hover:bg-krem/80"
            >
              {copyState === "ok" ? (
                <>
                  <CheckIcon className="h-4 w-4 text-emerald-700" />
                  {t.whatsapp.copied}
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  {copyState === "err" ? t.whatsapp.copyFailed : t.whatsapp.copy}
                </>
              )}
            </button>
          </div>
        </form>

        {/* GÖNDERİM SONRASI BİLGİ + SEPETİ TEMİZLE */}
        {sent && (
          <div className="mt-4 space-y-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-950 ring-1 ring-emerald-200">
            <p>{wasTruncated ? t.whatsapp.tooLong : t.whatsapp.sentInfo}</p>
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-bordo px-4 text-sm font-semibold text-krem transition hover:bg-bordo-light"
              >
                {t.whatsapp.clear}
              </button>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-medium">{t.whatsapp.clearConfirm}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-kirmizi px-3 text-xs font-semibold text-white hover:bg-kirmizi-dark"
                  >
                    Evet, temizle
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-white px-3 text-xs font-semibold text-bordo ring-1 ring-bordo/20"
                  >
                    Vazgeç
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MESAJ ÖNİZLEMESİ */}
        <details className="mt-5 rounded-xl bg-krem-light p-3.5 text-xs">
          <summary className="cursor-pointer font-semibold text-bordo">
            {t.whatsapp.preview}
          </summary>
          <pre className="mt-2.5 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-murekkep/85">
            {payload.fullMessage}
          </pre>
        </details>

        {isWhatsappPlaceholder && (
          <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
            {t.whatsapp.numberMissing}
          </p>
        )}
      </section>
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  error,
  placeholder,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-murekkep">
        {label}
        {required ? (
          <span className="ml-0.5 text-kirmizi" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1 font-normal text-murekkep/60">({t.form.optional})</span>
        )}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`mt-1.5 h-11 w-full rounded-xl border-0 bg-krem-light px-3.5 text-base text-murekkep ring-1 placeholder:text-murekkep/45 focus:outline-none focus:ring-2 sm:text-sm ${
          error ? "ring-kirmizi focus:ring-kirmizi" : "ring-bordo/15 focus:ring-bordo"
        }`}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs font-medium text-kirmizi">
          {error}
        </p>
      )}
    </div>
  );
}
