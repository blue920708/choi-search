import { Link } from 'react-router-dom'
import '../App.css'

const PIPELINE = ['choi-naver-crawler', 'DB / RabbitMQ', 'choi-indexer', 'choi-search']

const FEATURES = [
  '키워드 전문(全文) 검색 (제목 + 본문)'
]

const STACK_GROUPS = [
  {
    app: 'choi-search',
    role: '프론트엔드',
    items: ['React', 'Vite'],
  },
  {
    app: 'choi-indexer',
    role: '검색 API 서버',
    items: ['Spring Boot 3', 'Elasticsearch', 'DB', 'RabbitMQ'],
  },
  {
    app: 'choi-naver-crawler',
    role: '네이버 뉴스 크롤러',
    items: ['Python'],
  },
]

function AboutPage() {
  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <Link to="/" className="brand">
            <span className="brand-logo">📰</span>
            <span className="brand-name">뉴스</span>
          </Link>

          <Link to="/" className="nav-link nav-link--back">
            ← 검색으로 돌아가기
          </Link>
        </div>
      </header>

      <main className="page about-page">
        <section className="about-hero">
          <h1>프로젝트 소개</h1>
          <p>네이버 뉴스를 수집하고 색인해서 빠르게 검색할 수 있는 개인 뉴스 검색 서비스입니다.</p>
        </section>

        <section className="about-section">
          <h2>아키텍처</h2>
          <div className="pipeline">
            {PIPELINE.map((step, idx) => (
              <span key={step} className="pipeline-item">
                <span className="pipeline-step">{step}</span>
                {idx < PIPELINE.length - 1 && <span className="pipeline-arrow">→</span>}
              </span>
            ))}
          </div>
          <p className="pipeline-desc">
            Python 크롤러가 네이버 뉴스를 수집해 DB에 저장하고, RabbitMQ 큐를 통해 색인 요청을
            전달합니다. Spring Boot 기반의 choi-indexer가 이를 받아 Elasticsearch에 색인하면,
            choi-search가 검색 API를 호출해 화면에 보여줍니다.
          </p>
        </section>

        <section className="about-section">
          <h2>주요 기능</h2>
          <ul className="about-list">
            {FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="about-section">
          <h2>기술 스택</h2>
          <div className="stack-groups">
            {STACK_GROUPS.map((g) => (
              <div key={g.app} className="stack-group">
                <div className="stack-group-header">
                  <span className="stack-app">{g.app}</span>
                  <span className="stack-app-role">{g.role}</span>
                </div>
                <div className="stack-chips">
                  {g.items.map((item) => (
                    <span key={item} className="stack-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <span>개발자 최성훈</span>
          <span>·</span>
          <a href="mailto:blue920708@naver.com">blue920708@naver.com</a>
        </footer>
      </main>
    </div>
  )
}

export default AboutPage
