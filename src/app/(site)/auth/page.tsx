"use client";

import { AuthTemplate } from "@/components/templates/AuthTemplate";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthInner />
    </Suspense>
  );
}

function AuthInner() {
  const searchParams = useSearchParams();

  const initialTab = useMemo<"login" | "register">(() => {
    const t = searchParams.get("tab");
    return t === "register" ? "register" : "login";
  }, [searchParams]);

  const [tab, setTab] = useState<"login" | "register">(initialTab);

  return <AuthTemplate tab={tab} onTabChange={setTab} />;
}