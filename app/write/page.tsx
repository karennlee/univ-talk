
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function WritePage() {
  const router = useRouter();

  const [category, setCategory] = useState("자유게시판");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [universityA, setUniversityA] = useState("");
  const [universityB, setUniversityB] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!title.trim() || !content.trim()) {
      setErrorMessage("제목과 내용을 입력해 주세요.");
      return;
    }

    setLoading(true);

    const supabase = createClient();
    const { data: { user }, error: userError } =
      await supabase.auth.getUser();

    if (userError || !user) {
      setErrorMessage("로그인이 필요합니다.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("posts").insert({
      user_id: user.id,
      category,
      title: title.trim(),
      content: content.trim(),
      university_a: universityA.trim() || null,
      university_b: universityB.trim() || null,
    });

    if (error) {
      setErrorMessage("게시글 등록에 실패했어요: " + error.message);
      setLoading(false);
      return;
    }

    alert("게시글이 등록되었습니다!");
    router.push("/");
    router.refresh();
  }

  return (
    <main className="site">
      <header className="header">
        <a className="logo" href="/">
          UNIV<span>TALK</span>
        </a>
        <a className="login" href="/">홈으로</a>
      </header>

      <section className="content">
        <p className="eyebrow">COMMUNITY</p>
        <h1>새 게시글 작성</h1>

        <form onSubmit={handleSubmit}>
          <p>카테고리</p>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="자유게시판">자유게시판</option>
            <option value="대학 인식">대학 인식</option>
            <option value="대학 비교">대학 비교</option>
            <option value="대학별 게시판">대학별 게시판</option>
          </select>

          <p>제목</p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력해 주세요."
            maxLength={100}
            required
          />

          <p>비교할 대학 A (선택)</p>
          <input
            value={universityA}
            onChange={(e) => setUniversityA(e.target.value)}
            placeholder="예: 국민대학교"
          />

          <p>비교할 대학 B (선택)</p>
          <input
            value={universityB}
            onChange={(e) => setUniversityB(e.target.value)}
            placeholder="예: 숭실대학교"
          />

          <p>내용</p>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="여러분의 이야기를 들려주세요."
            rows={10}
            required
          />

          {errorMessage && <p>{errorMessage}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "등록 중..." : "게시글 등록하기"}
          </button>
        </form>
      </section>
    </main>
  );
}
