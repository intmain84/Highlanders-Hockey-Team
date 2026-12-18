"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/Button";
import { Input, Textarea } from "@/components/form/Field";
import { cn } from "@/lib/utils";

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

type Status = "idle" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BADGE_SHADOW = [
  "-21.476px 25.055px 47px color-mix(in srgb, var(--background) 25%, transparent)",
  "-10.872px 12.684px 20.489px color-mix(in srgb, var(--background) 17%, transparent)",
  "-2.265px 2.643px 4.544px color-mix(in srgb, var(--background) 11%, transparent)",
]
  .map((shadow) => `drop-shadow(${shadow})`)
  .join(" ");

const STATUS_CONTENT = {
  success: {
    icon: "/status-success.svg",
    iconClassName: "left-[2.75rem] top-[3.0625rem] w-[2.75rem]",
    title: (
      <>
        Success!
        <br />
        check your e-mail
      </>
    ),
    description: (
      <>
        We’ve sent everything you need.
        <br />
        See you at XXX!
      </>
    ),
    action: "Okay",
  },
  error: {
    icon: "/status-error.svg",
    iconClassName: "left-[2.884rem] top-[2.759rem] size-10",
    title: "An error occurred",
    description: (
      <>
        Your message wasn’t sent.
        <br />
        Please try again in a moment.
      </>
    ),
    action: "Try again",
  },
};

async function sendMessage(values: ContactFormValues) {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
  if (!endpoint) throw new Error("NEXT_PUBLIC_CONTACT_ENDPOINT is not set");

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
}

export default function ContactForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    // TEMP: there is no real endpoint yet. We show the values in an alert
    // and always open the success screen.
    void sendMessage;
    alert(JSON.stringify(values, null, 2));
    setStatus("success");
  }

  function handleStatusAction() {
    if (status === "success") reset();
    setStatus("idle");
  }

  const content = status === "idle" ? null : STATUS_CONTENT[status];

  return (
    // The form stays under the status panel (hidden), so the card height
    // does not change and the values are not lost.
    <div
      className={cn(
        "grid rounded-[1.875rem] bg-accent p-4 lg:rounded-[2.5rem] lg:p-8",
        className,
      )}
    >
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        inert={status !== "idle"}
        className={cn(
          "col-start-1 row-start-1 flex flex-col gap-[1.125rem]",
          status !== "idle" && "invisible",
        )}
      >
        <Input
          label="Name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", {
            validate: (value) =>
              value.trim() !== "" || "Please fill in your name",
          })}
        />
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", {
            validate: (value) => {
              const email = value.trim();
              if (email === "") return "Please fill in your email";
              if (!EMAIL_PATTERN.test(email))
                return "This email doesn’t look valid";
              return true;
            },
          })}
        />
        <Textarea
          label="Message"
          error={errors.message?.message}
          {...register("message", {
            validate: (value) =>
              value.trim() !== "" || "Please write your message",
          })}
        />

        <div className="flex flex-col gap-2">
          <Button
            type="submit"
            variant="dark"
            paddingX="1.5rem"
            disabled={isSubmitting}
            className="disabled:cursor-not-allowed disabled:opacity-60 lg:w-full"
          >
            Send message
          </Button>
          <p className="text-center text-[0.625rem] text-accent-foreground opacity-50">
            By clicking &quot;Send message&quot;, I agree to the Privacy Policy
            and Terms of Use
          </p>
        </div>
      </form>

      {content && (
        <div className="col-start-1 row-start-1 flex flex-col items-center justify-between gap-8">
          <div className="flex w-full flex-col items-center gap-4">
            <div className="relative size-[8.25rem] shrink-0">
              <img
                src="/status-badge.avif"
                alt=""
                className="size-full select-none"
                style={{ filter: BADGE_SHADOW }}
              />
              <img
                src={content.icon}
                alt=""
                className={cn("absolute select-none", content.iconClassName)}
              />
            </div>

            <div className="flex w-full flex-col gap-4 text-center text-accent-foreground">
              <p className="text-[2rem] font-bold leading-[normal]">
                {content.title}
              </p>
              <p className="text-base font-medium leading-6">
                {content.description}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="dark"
            paddingX="1.5rem"
            onClick={handleStatusAction}
            className="lg:w-full"
          >
            {content.action}
          </Button>
        </div>
      )}
    </div>
  );
}
