
const posts = [
  {
    category: "대학 인식",
    title: "국민대학교 실제 재학생분들 학교 분위기 어떤가요?",
    content: "학교생활이나 주변 인식이 궁금해요!",
    comments: 12,
    likes: 24,
  },
  {
    category: "대학 비교",
    title: "A대학교와 B대학교 중 어디가 더 좋을까요?",
    content: "통학과 학교생활 등 여러 부분을 비교하고 싶어요.",
    comments: 18,
    likes: 31,
  },
  {
    category: "대학별 게시판",
    title: "새내기인데 입학 전에 준비할 게 있을까요?",
    content: "선배님들의 조언 부탁드립니다!",
    comments: 7,
    likes: 15,
  },
];

export default function Home() {
  return (
    <main className="site">
      <header className="header">
        <a className="logo" href="/">UNIV<span>TALK</span></a>
        <nav>
          <a href="#posts">커뮤니티</a>
          <a href="#about">서비스 소개</a>
        </nav>
        <a className="login" href="/login">로그인</a>
      </header>

      <section className="hero">
        <p className="eyebrow">UNIVERSITY COMMUNITY</p>
        <h1>대학에 대한 궁금증,<br />여기서 이야기해요.</h1>
        <p className="heroText">
          수험생부터 재학생, 졸업생까지<br />
          대학에 관한 솔직한 이야기를 나누는 공간
        </p>
        <a className="writeButton" href="/login">질문하러 가기 →</a>
      </section>

      <section className="content" id="posts">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow">COMMUNITY</p>
            <h2>지금 올라온 이야기</h2>
          </div>
          <a href="/login" className="more">질문 작성하기 +</a>
        </div>

        <div className="categories">
          <span>전체</span>
          <span>대학 인식</span>
          <span>대학 비교</span>
          <span>대학별 게시판</span>
        </div>

        <div className="postList">
          {posts.map((post) => (
            <article className="post" key={post.title}>
              <span className="tag">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <div className="postMeta">
                <span>♡ {post.likes}</span>
                <span>답변 {post.comments}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="about">
        <a className="logo" href="/">UNIV<span>TALK</span></a>
        <p>대학 이야기를 나누는 새로운 공간.</p>
        <small>© 2026 UNIV TALK</small>
      </footer>
    </main>
  );
}
