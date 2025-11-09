"use client";

import { useEffect } from "react";
import LoginForm from "@/components/forms/login-form";

export default function LoginPage() {
  useEffect(() => {
    // Clear old session on visiting login page
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  return (
    <section className="max-w-md mx-auto py-12">
      <h1 className="text-2xl font-semibold mb-6">Login</h1>
      <LoginForm />
    </section>
  );
}
