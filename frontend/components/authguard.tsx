"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { userAuthStore } from "@/utils/store";
const PUBLIC_ROUTES = ["/auth"];

export  function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = userAuthStore((state) => state.user);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

    if (!user && !isPublicRoute) {
      router.replace("/auth");
    } else if (user && isPublicRoute) {
      router.replace("/workflows");
    }
  }, [user, pathname, isHydrated, router]);

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  const isRedirecting = isHydrated && ((!user && !isPublicRoute) || (user && isPublicRoute));

  return (
    <>
      {(!isHydrated || isRedirecting) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
          {/* Optional loading spinner */}
        </div>
      )}
      {children}
    </>
  );
}


export default function AuthCheck({children}:{children:React.ReactNode}){

    return <Suspense>
        <AuthGuard>{children}</AuthGuard>
    </Suspense>
}