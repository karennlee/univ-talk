
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nickname },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("가입 확인 메일을 보냈어요. 이메일을 확인해 주세요!");
    }

    setLoading(false);
  }

  return (
    <main style={{ maxWidth: 420, margin: "80px auto", padding: 24 }}>
      <h1>UNIV TALK 회원가입</h1>
      <p>대학에 대한 이야기를 함께 나눠요.</p>

      <form onSubmit={handleSignup}>
        <input
          placeholder="닉네임"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: 12, marginTop: 16 }}
        />

        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: 12, marginTop: 12 }}
        />

        <input
          type="password"
          placeholder="비밀번호 (8자 이상)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
          style={{ display: "block", width: "100%", padding: 12, marginTop: 12 }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 14, marginTop: 20 }}
        >
          {loading ? "가입 중..." : "회원가입"}
        </button>
      </form>

      {message && <p>{message}</p>}

      <p style={{ marginTop: 20 }}>
        이미 계정이 있나요? <Link href="/login">로그인</Link>
      </p>
    </main>
  );
}
