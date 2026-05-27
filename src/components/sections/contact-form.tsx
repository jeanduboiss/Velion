"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { submitContactForm } from "@/lib/actions/contact";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

const serviceOptions = [
  { id: "Desarrollo de Software", label: "Desarrollo de Software" },
  { id: "Plataformas SaaS", label: "Plataformas SaaS" },
  { id: "Apps Nativas", label: "Apps Nativas" },
  { id: "Automatización", label: "Automatización" },
  { id: "Marca y Estrategia", label: "Marca y Estrategia" },
  { id: "Otro", label: "Otro" },
];

const formSchema = z.object({
  firstName: z.string().min(1, "El nombre es obligatorio"),
  lastName: z.string().min(1, "El apellido es obligatorio"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  services: z.array(z.string()).optional(),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type FormData = z.infer<typeof formSchema>;

interface AnimatedFieldProps {
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onBlur: () => void;
  name: string;
  ref: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
}

function AnimatedInput({
  label,
  type = "text",
  field,
  isTextarea = false,
}: {
  label: string;
  type?: string;
  field: AnimatedFieldProps;
  isTextarea?: boolean;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = typeof field.value === "string" && field.value.length > 0;

  const baseClassName = cn(
    "w-full bg-transparent border-0 border-b-2 border-white/[0.12] px-0 py-4 text-[16px] font-sans text-white placeholder-transparent outline-none transition-colors duration-300",
    isFocused ? "border-[#FF1F2D]/40" : hasValue ? "border-white/25" : "",
  );

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => {
    setIsFocused(false);
    field.onBlur();
  };

  return (
    <div className="relative pt-5">
      {isTextarea ? (
        <textarea
          name={field.name}
          ref={field.ref as React.Ref<HTMLTextAreaElement>}
          value={field.value ?? ""}
          onChange={field.onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          rows={3}
          placeholder={label}
          className={cn(baseClassName, "resize-none")}
        />
      ) : (
        <input
          name={field.name}
          ref={field.ref as React.Ref<HTMLInputElement>}
          value={field.value ?? ""}
          onChange={field.onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          type={type}
          placeholder={label}
          className={baseClassName}
        />
      )}

      <label
        className={cn(
          "absolute left-0 font-sans tracking-wide transition-all duration-300 pointer-events-none",
          isFocused || hasValue
            ? "top-0 text-[11px] text-[#FF1F2D]/80 tracking-[0.1em]"
            : "top-[30px] text-[15px] text-white/35",
        )}
      >
        {label}
      </label>

      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isFocused ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="relative flex items-center gap-3 mb-7 overflow-hidden">
      <div className="w-4 h-[1px] bg-[#FF1F2D] shrink-0" />
      <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FF1F2D]/80 relative z-10">
        {label}
      </span>
      <span
        className="absolute right-0 top-1/2 font-title font-black leading-none select-none pointer-events-none text-white/[0.045]"
        style={{
          fontSize: "clamp(3rem, 5.5vw, 5rem)",
          transform: "translateY(-55%)",
        }}
      >
        {number}
      </span>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent my-8" />
  );
}

export function ContactForm() {
  const t = useTranslations("Contact");
  const [isPending, setIsPending] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      services: [],
      message: "",
    },
  });

  async function onSubmit(values: FormData) {
    setIsPending(true);
    try {
      const res = await submitContactForm(values);
      if (res.success) {
        toast.success(t("form.successTitle"), {
          description: t("form.successDescription"),
        });
        form.reset();
      } else {
        toast.error(t("form.errorTitle"), {
          description: res.error || t("form.errorDescription"),
        });
      }
    } catch {
      toast.error(t("form.errorTitle"), {
        description: t("form.errorDescription"),
      });
    } finally {
      setIsPending(false);
    }
  }

  const activeServices = form.watch("services") ?? [];

  const toggleService = (id: string) => {
    const current = form.getValues("services") ?? [];
    form.setValue(
      "services",
      current.includes(id) ? current.filter((s) => s !== id) : [...current, id],
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* 01 — Identidad */}
        <div>
          <SectionLabel number="01" label="Identidad" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <AnimatedInput
                      label="Nombres"
                      field={field as unknown as AnimatedFieldProps}
                    />
                  </FormControl>
                  <FormMessage className="text-[12px] pt-1 pl-0" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <AnimatedInput
                      label="Apellidos"
                      field={field as unknown as AnimatedFieldProps}
                    />
                  </FormControl>
                  <FormMessage className="text-[12px] pt-1 pl-0" />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Divider />

        {/* 02 — Contacto */}
        <div>
          <SectionLabel number="02" label="Contacto" />
          <div className="space-y-1">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <AnimatedInput
                      label="Email"
                      type="email"
                      field={field as unknown as AnimatedFieldProps}
                    />
                  </FormControl>
                  <FormMessage className="text-[12px] pt-1 pl-0" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <AnimatedInput
                      label="Teléfono"
                      type="tel"
                      field={field as unknown as AnimatedFieldProps}
                    />
                  </FormControl>
                  <FormMessage className="text-[12px] pt-1 pl-0" />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Divider />

        {/* 03 — Proyecto */}
        <div>
          <SectionLabel number="03" label="Proyecto" />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="mb-7">
                <FormControl>
                  <AnimatedInput
                    label="Cuéntanos sobre tu proyecto..."
                    field={field as unknown as AnimatedFieldProps}
                    isTextarea
                  />
                </FormControl>
                <FormMessage className="text-[12px] pt-1 pl-0" />
              </FormItem>
            )}
          />

          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => toggleService(option.id)}
                className={cn(
                  "px-4 py-[7px] rounded-full text-[13px] font-medium tracking-wide border transition-all duration-300",
                  activeServices.includes(option.id)
                    ? "bg-[#FF1F2D]/[0.12] border-[#FF1F2D]/60 text-[#FF1F2D]"
                    : "bg-white/[0.02] border-white/[0.12] text-white/50 hover:border-white/30 hover:text-white/80",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-10">
          <motion.button
            type="submit"
            disabled={isPending}
            className="group/btn relative w-full rounded-xl overflow-hidden bg-primary h-14 flex items-center justify-center gap-3 font-semibold text-[16px] text-white disabled:opacity-60 disabled:cursor-not-allowed"
            whileHover={{
              scale: 1.01,
              boxShadow: "0 8px 32px rgba(194,33,15,0.4)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
          >
            <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-[200%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none" />
            {isPending ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
              />
            ) : (
              <>
                <span className="relative z-10">Enviar mensaje</span>
                <ArrowUpRight className="relative z-10 w-5 h-5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
              </>
            )}
          </motion.button>
        </div>
      </form>
    </Form>
  );
}
