
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("로그인에 실패했어요. 이메일과 비밀번호를 확인해 주세요.");
    } else {
      window.location.href = "/";
    }

    setLoading(false);
  }

  return (
    <main style={{ maxWidth: 420, margin: "80px auto", padding: 24 }}>
      <h1>UNIV TALK 로그인</h1>
      <p>다시 만나서 반가워요!</p>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: 12, marginTop: 16 }}
        />

        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: 12, marginTop: 12 }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 14, marginTop: 20 }}
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>
      </form>

      {message && <p>{message}</p>}

      <p style={{ marginTop: 20 }}>
        아직 계정이 없나요? <Link href="/signup">회원가입</Link>
      </p>
    </main>
  );
}
