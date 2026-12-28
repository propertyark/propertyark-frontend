"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Controller,
  Control,
  FieldValues,
  Path,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { ArrowRight, Building2, ChevronLeft, UserRound } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { FieldError } from "@/components/ui/field";
import { TextField } from "./text-field";
import { CountryPhoneField } from "./country-phone-field";
import { KycUploadField } from "./kyc-upload-field";
import {
  buyerRegisterSchema,
  vendorRegisterSchema,
  BuyerRegisterValues,
  VendorRegisterValues,
} from "@/features/authentication/validation/register.schema";
import {
  useRegisterBuyer,
  useRegisterVendor,
} from "@/features/authentication/hooks/use-register";
import { getApiErrorMessage } from "@/services/api-error";
import { toast } from "sonner";
import { saveLocalRegistrationProfile } from "@/features/authentication/utils/local-registration-profile";
import { startGoogleAuth } from "@/features/authentication/utils/google-auth";
import { AuthAnnouncementBanner } from "@/components/shared/site-announcement";
import { markVendorWelcomeBonusPending } from "@/features/authentication/utils/vendor-welcome-bonus";

const BASE_DEFAULTS = {
  firstName: "",
  lastName: "",
  country: "NG",
  phoneNumber: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeToTerms: true,
};

type RegisterRole = "user" | "vendor";
const UNCERTAIN_REGISTRATION_STATUSES = new Set([502, 503, 504]);

export function RegisterForm({
  initialRole = null,
}: {
  initialRole?: RegisterRole | null;
}) {
  const [role, setRole] = useState<RegisterRole | null>(initialRole);
  const router = useRouter();

  const registerBuyer = useRegisterBuyer();
  const registerVendor = useRegisterVendor();

  const buyerForm = useForm<BuyerRegisterValues>({
    resolver: zodResolver(buyerRegisterSchema),
    defaultValues: BASE_DEFAULTS,
  });

  const vendorForm = useForm<VendorRegisterValues>({
    resolver: zodResolver(vendorRegisterSchema),
    defaultValues: {
      ...BASE_DEFAULTS,
      kycDocument: undefined as unknown as File,
    },
  });

  useEffect(() => {
    router.prefetch("/verify");
  }, [router]);

  function saveRegistrationProfile(
    values: BuyerRegisterValues | VendorRegisterValues,
  ) {
    saveLocalRegistrationProfile({
      id: null,
      fullName: `${values.firstName.trim()} ${values.lastName.trim()}`,
      email: values.email,
      avatarUrl: null,
      phone: values.phoneNumber,
      location: values.country,
    });
  }

  function continueToVerification(email: string) {
    router.push(`/verify?email=${encodeURIComponent(email)}`);
  }

  function handleRegistrationSuccess(
    values: BuyerRegisterValues | VendorRegisterValues,
  ) {
    saveRegistrationProfile(values);
    toast.success(
      "Account created. Check your email for the verification code.",
    );
    continueToVerification(values.email);
  }

  function handleRegistrationError(
    error: unknown,
    registrationRole: RegisterRole,
  ) {
    const message = getApiErrorMessage(error, "Unable to create your account.");
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      if (
        (status === 400 || status === 403 || status === 409) &&
        /already registered|already exists|already in use|duplicate|unique constraint/i.test(
          message,
        )
      ) {
        const duplicateMessage =
          "An account with this email already exists. Please log in or reset your password.";
        if (registrationRole === "user") {
          buyerForm.setError("email", { message: duplicateMessage });
        } else {
          vendorForm.setError("email", { message: duplicateMessage });
        }
        toast.error(duplicateMessage);
        return;
      }

      const requestOutcomeIsUncertain =
        error.code === "ECONNABORTED" ||
        !error.response ||
        (status !== undefined && UNCERTAIN_REGISTRATION_STATUSES.has(status));

      if (requestOutcomeIsUncertain) {
        toast.error(
          "Registration could not be confirmed. If you receive a verification code, open the verification page; otherwise, please try again.",
        );
        return;
      }
    }

    toast.error(message);
  }

  if (!role) {
    return (
      <div className="flex w-full max-w-lg flex-col">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          Back
        </Link>

        <h1 className="mt-6 text-2xl font-semibold text-foreground sm:text-3xl">
          How will you use PropertyArk?
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Choose what you want to do first. You can change how you use your
          account later.
        </p>

        <div className="mt-8 flex flex-col gap-4">
          <RoleChoice
            title="I'm a Vendor"
            description="Post, promote, and manage verified properties for sale or rent."
            icon={Building2}
            onClick={() => setRole("vendor")}
          />
          <RoleChoice
            title="I'm a Buyer / Renter"
            description="Save the homes you like and manage your preferences."
            icon={UserRound}
            onClick={() => setRole("user")}
          />
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary hover:text-primary-hover"
          >
            Login Here
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-lg flex-col">
      <button
        type="button"
        onClick={() => setRole(null)}
        disabled={registerBuyer.isPending || registerVendor.isPending}
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ChevronLeft className="size-4" />
        Back
      </button>

      <h1 className="mt-6 text-2xl font-semibold text-foreground sm:text-3xl">
        Create your account
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Join PropertyArk to track favorites, organize viewings, and keep every
        chat, document, and alert in sync.
      </p>

      <AuthAnnouncementBanner className="mt-6" />
      <p className="mt-6 text-sm font-medium text-primary">
        {role === "vendor"
          ? "Agent / Landlord account"
          : "Buyer / Renter account"}
      </p>

      {role === "user" ? (
        <form
          key="buyer-registration-form"
          onSubmit={buyerForm.handleSubmit((values) =>
            registerBuyer.mutate(values, {
              onSuccess: () => handleRegistrationSuccess(values),
              onError: (error) => handleRegistrationError(error, "user"),
            }),
          )}
          className="mt-6 flex flex-col gap-5"
        >
          <TextField
            control={buyerForm.control}
            name="firstName"
            label="First Name"
            placeholder="Input your First Name"
          />
          <TextField
            control={buyerForm.control}
            name="lastName"
            label="Last Name"
            placeholder="Input your Last Name"
          />
          <CountryPhoneField
            control={buyerForm.control}
            countryName="country"
            phoneName="phoneNumber"
          />
          <TextField
            control={buyerForm.control}
            name="email"
            label="Email"
            placeholder="Input your Email"
            type="email"
          />
          <TextField
            control={buyerForm.control}
            name="password"
            label="Password"
            placeholder="Input your Password"
            type="password"
            autoComplete="new-password"
          />
          <TextField
            control={buyerForm.control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Confirm your Password"
            type="password"
            autoComplete="new-password"
          />
          <TermsCheckbox control={buyerForm.control} />
          <Button
            type="submit"
            disabled={registerBuyer.isPending}
            className="h-12 rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            {registerBuyer.isPending && <Spinner data-icon="inline-start" />}
            {registerBuyer.isPending ? "Creating account..." : "Register"}
          </Button>
        </form>
      ) : (
        <form
          key="vendor-registration-form"
          onSubmit={vendorForm.handleSubmit((values) =>
            registerVendor.mutate(values, {
              onSuccess: () => {
                markVendorWelcomeBonusPending(values.email);
                handleRegistrationSuccess(values);
              },
              onError: (error) => handleRegistrationError(error, "vendor"),
            }),
          )}
          className="mt-6 flex flex-col gap-5"
        >
          <TextField
            control={vendorForm.control}
            name="firstName"
            label="First Name"
            placeholder="Input your First Name"
          />
          <TextField
            control={vendorForm.control}
            name="lastName"
            label="Last Name"
            placeholder="Input your Last Name"
          />
          <CountryPhoneField
            control={vendorForm.control}
            countryName="country"
            phoneName="phoneNumber"
          />
          <TextField
            control={vendorForm.control}
            name="email"
            label="Email"
            placeholder="Input your Email"
            type="email"
          />
          <KycUploadField control={vendorForm.control} name="kycDocument" />
          <TextField
            control={vendorForm.control}
            name="password"
            label="Password"
            placeholder="Input your Password"
            type="password"
            autoComplete="new-password"
          />
          <TextField
            control={vendorForm.control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Confirm your Password"
            type="password"
            autoComplete="new-password"
          />
          <TermsCheckbox control={vendorForm.control} />
          <Button
            type="submit"
            disabled={registerVendor.isPending}
            className="h-12 rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            {registerVendor.isPending && <Spinner data-icon="inline-start" />}
            {registerVendor.isPending ? "Creating account..." : "Register"}
          </Button>
          {registerVendor.isPending && (
            <div
              className="flex flex-col gap-2"
              role="status"
              aria-live="polite"
            >
              <Progress value={registerVendor.uploadProgress} />
              <p className="text-center text-xs text-muted-foreground">
                {registerVendor.uploadProgress < 100
                  ? `Uploading identification… ${registerVendor.uploadProgress}%`
                  : "Upload complete. Finishing account setup…"}
              </p>
            </div>
          )}
        </form>
      )}

      <div className="my-5 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs uppercase text-muted-foreground">or</span>
        <Separator className="flex-1" />
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={() => {
          try {
            startGoogleAuth({
              role: role === "vendor" ? "VENDOR" : "USER",
              requireVendorKyc: role === "vendor",
            });
          } catch (error) {
            toast.error(
              error instanceof Error
                ? error.message
                : "Unable to start Google authentication.",
            );
          }
        }}
        className="h-12 rounded-lg border-border text-sm font-medium text-foreground hover:bg-accent"
      >
        <Image
          src="/icons8-google-50.svg"
          alt=""
          width={18}
          height={18}
          data-icon="inline-start"
        />
        Continue with Google as {role === "vendor" ? "Vendor" : "User"}
      </Button>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Login Here
        </Link>
      </p>
    </div>
  );
}

function RoleChoice({
  title,
  description,
  icon: Icon,
  onClick,
}: {
  title: string;
  description: string;
  icon: typeof Building2;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-28 w-full items-center gap-4 rounded-xl border border-border bg-card p-4 text-left transition-[border-color,background-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/5 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-5 sm:p-5"
    >
      <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary sm:size-16">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold text-foreground sm:text-lg">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
          {description}
        </span>
      </span>
      <ArrowRight
        className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
        aria-hidden="true"
      />
    </button>
  );
}

function TermsCheckbox<T extends FieldValues>({
  control,
}: {
  control: Control<T>;
}) {
  return (
    <Controller
      control={control}
      name={"agreeToTerms" as Path<T>}
      render={({ field, fieldState }) => (
        <div>
          <label className="flex items-start gap-2 text-sm text-muted-foreground">
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
              className="mt-0.5 data-[state=checked]:border-secondary data-[state=checked]:bg-secondary"
            />
            <span>
              By signing up confirm you agree to our{" "}
              <Link
                href="/terms"
                className="text-foreground underline underline-offset-2"
              >
                Terms and Condition
              </Link>
            </span>
          </label>
          {fieldState.error && (
            <FieldError>{fieldState.error.message}</FieldError>
          )}
        </div>
      )}
    />
  );
}
