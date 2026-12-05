"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TriangleAlertIcon } from "lucide-react";
import Image from "next/image";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { syncAdminSessionCookie } from "@/lib/adminSessionCookie";
import { isDemoMode } from "@/lib/demo";

// เปลี่ยนจาก 'export function LoginForm' เป็น 'export const LoginForm'
// และใช้ Arrow Function Syntax
export const LoginForm = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const demoEnabled = isDemoMode();

  const handleDemoEnter = async () => {
    setError(null);
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: "demo@smart-th.com",
      password: "demo-sandbox-login",
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    await syncAdminSessionCookie(
      data.session?.access_token ?? null,
      data.session?.expires_at
    );
    router.replace("/admin/dashboard");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    await syncAdminSessionCookie(
      data.session?.access_token ?? null,
      data.session?.expires_at
    );

    router.replace("/admin/dashboard");
  };
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center flex flex-col items-center gap-2">
          <div className="flex size-[80px] items-center justify-center overflow-hidden rounded-full border border-solid border-gray-alpha-400 bg-[hsla(0,0%,9%,1)]">
            {/* ตรวจสอบว่า `sdo_logo.png` มีพื้นหลังโปร่งใสหรือไม่
                ถ้าโลโก้เป็นสีขาวบนพื้นหลังโปร่งใส อาจจะดูดีกว่าบนพื้นหลังสีนี้ */}
            <Image src="/sdo_logo.png" alt="SDO Logo" width={80} height={80} />
          </div>
          <CardTitle className="text-2xl font-bold">
            Sign in to <span className="text-primary">sd0</span> Admin
          </CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {demoEnabled && (
            <div className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 space-y-2.5">
              <p className="text-xs text-emerald-300 font-medium">
                Sandbox Mode: Try creating, editing &amp; deleting projects safely in your browser.
              </p>
              <Button
                type="button"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white"
                onClick={handleDemoEnter}
                disabled={loading}
              >
                {loading ? "Entering Sandbox..." : "1-Click Enter Demo Sandbox"}
              </Button>
              <p className="text-[11px] text-muted-foreground text-center">
                Or sign in below with any email &amp; password (6+ chars).
              </p>
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@work-email.com"
                  autoComplete="email"
                  required
                  className="h-12"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  className="h-12"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>
              <Field>
                {error && (
                  <Alert className="bg-destructive/10 text-destructive border-none">
                    <TriangleAlertIcon />
                    <AlertTitle>Login failed</AlertTitle>
                    <AlertDescription className="text-destructive/80">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
