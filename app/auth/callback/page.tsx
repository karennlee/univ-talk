
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("이메일 인증을 확인하고 있어요...");

  useEffect(() => {
    const supabase = createClient();

    async function finishAuth() {
      const code = new URLSearchParams(window.location.search).get("code");

      if (!code) {
        setMessage("인증 코드를 찾을 수 없어요. 회원가입을 다시 확인해 주세요.");
        return;
      }

      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        setMessage("인증 처리에 실패했어요. 다시 회원가입을 진행해 주세요.");
        return;
      }

      setMessage("이메일 인증이 완료됐어요!");
      router.replace("/");
    }

    finishAuth();
  }, [router]);

  return <main style={{ padding: "40px", textAlign: "center" }}>{message}</main>;
}
