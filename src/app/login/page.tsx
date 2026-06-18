"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md animate-in fade-in zoom-in duration-500">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <CardTitle className="text-3xl">පද්ධතියට ඇතුල්වීම</CardTitle>
          <p className="text-sm text-gray-500 mt-2">බෞද්ධ කටයුතු තොරතුරු පද්ධතිය</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">පරිශීලක නාමය</label>
              <Input placeholder="ඔබගේ පරිශීලක නාමය ඇතුළත් කරන්න" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">මුරපදය</label>
              <Input type="password" placeholder="ඔබගේ මුරපදය ඇතුළත් කරන්න" required />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "ඇතුල්වෙමින් පවතී..." : "ඇතුල්වන්න"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
