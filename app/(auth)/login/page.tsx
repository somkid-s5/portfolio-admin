import { LoginForm } from "@/components/login-form";
import { DemoBanner } from "@/components/demo-banner";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full flex-col bg-gray-950">
      <DemoBanner />
      <div className="flex flex-1 items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
