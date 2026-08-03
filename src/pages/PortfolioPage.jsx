import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const CAREERS = [
  {
    company: '비큐에이아이',
    team: '백엔드개발팀',
    period: '2024.06 ~ 2026.03',
    summary: 'AI·빅데이터 기반 뉴스미디어 플랫폼 개발',
    duties: ['자사 서비스 백엔드 API 개발 및 유지보수'],
    projects: [
      {
        name: 'JCopilot (AI 기사작성·취재보조 솔루션)',
        meta: '약 4개월 · 팀 규모 2명 중 50% 담당',
        overview: 'Python FastAPI 기반 REST API 개발',
        tasks: [
          {
            title: 'AI 기사작성 지원 API 설계 및 개발',
            items: [
              'HWP, PDF 등 다양한 첨부파일 형식에서 텍스트를 추출하여 동적 프롬프트 생성 로직 구현',
              'OpenAI API 연동 기사 초안 및 취재질의 생성 API 개발',
            ],
          },
          {
            title: '콘텐츠 라이브러리 개발',
            items: [
              '기사 내용 저장, 조회, 수정, 삭제 API 구현',
              '보도자료 파일 다운로드 기능 개발',
              '체험판 신청 시 고유 식별번호 발급 및 이메일 발송 자동화 구현',
            ],
          },
          {
            title: '사용자 인증',
            items: ['공개키·개인키로 사용자 식별 정보(매체, 사번, 부서 등) 암호화'],
          },
          {
            title: '배포 및 운영 환경 구축',
            items: ['Jenkins Pipeline을 이용한 CI/CD 환경 구축'],
          },
        ],
        achievements: ['ChatGPT-4o 기반 신규 서비스 릴리즈'],
        stack: ['Python', 'FastAPI', 'SQLAlchemy', 'MSSQL', 'Jenkins'],
      },
      {
        name: '통합 관리자 시스템 (구 관리자 시스템 기능 및 데이터 통합)',
        meta: '약 12개월 · 팀 규모 2명 중 50% 담당',
        overview: 'Spring Boot 기반 REST API 개발 및 데이터 마이그레이션',
        tasks: [
          { title: '상품 관리', items: ['상품 등록, 판매상태 관리, 패키지 상품 구성'] },
          { title: '정산율 관리', items: ['정산율 등록·수정 및 계산 로직 구현'] },
          {
            title: '인증 및 공통 기능',
            items: [
              'Redis + JWT 기반 로그인 및 세션 관리',
              '권한 기반 API 접근 제어',
              '공통 코드, 관리자, 권한, 부서, 메뉴, 로그 등 공통 기능 개발',
            ],
          },
          {
            title: '알림 기능',
            items: [
              '카카오 알림톡 API 기반 알림톡/이메일/LMS 메시징 및 템플릿 관리 기능 구현',
              'Spring Batch를 이용한 알림 발송 자동화 및 배치 처리',
            ],
          },
          {
            title: '데이터 마이그레이션',
            items: [
              '구 관리자 시스템 데이터 통합',
              '변경된 운영 정책에 따른 이관 로직 구현 및 매핑 테이블 설계',
            ],
          },
          {
            title: '배포 및 운영 환경 구축',
            items: ['Jenkins Pipeline을 이용한 CI/CD 환경 구축'],
          },
        ],
        achievements: [
          '분리 운영되던 영업 및 정산 관리자 시스템 통합',
          '분산된 관리자 시스템 데이터 통합',
          '자동 배포 환경 구축',
        ],
        stack: ['Java', 'Spring Boot', 'MyBatis', 'JPA', 'MSSQL', 'Redis', 'Spring Batch', 'Swagger', 'Jenkins'],
      },
      {
        name: 'AISurfer (뉴스미디어 모니터링 플랫폼)',
        meta: '약 4개월 · 팀 규모 4명 중 20% 담당',
        overview: 'Legacy PHP/ASP.NET 기능을 Spring Boot REST API로 전환',
        tasks: [
          { title: '뉴스 검색 기능', items: ['Elasticsearch 기반 뉴스 검색 REST API 개발'] },
          {
            title: '알림 기능',
            items: [
              '카카오 알림톡 API 기반 알림톡/이메일/LMS 메시징 및 템플릿 관리 기능 구현',
              '알림 발송 및 배치 처리',
            ],
          },
          {
            title: '배포 및 운영 환경 구축',
            items: ['Jenkins Pipeline을 이용한 CI/CD 환경 구축'],
          },
        ],
        achievements: ['Windows 설치형 프로그램을 SaaS 기반 서비스로 전환', '자동 배포 환경 구축'],
        stack: ['Java', 'Spring Boot', 'MyBatis', 'MSSQL', 'Redis', 'Elasticsearch', 'Swagger', 'Jenkins'],
      },
    ],
  },
  {
    company: '프리텔레콤',
    team: 'IT개발팀',
    period: '2023.02 ~ 2024.02',
    summary: '알뜰폰 플랫폼 풀스택 개발, 통신사 연동 백엔드 개발',
    duties: [
      '자사 플랫폼 및 어드민 풀스택 개발 및 유지보수',
      '통신사 연동 서버 백엔드 개발 및 유지보수',
      '운영 서비스 이슈 및 CS 장애 대응',
    ],
    projects: [
      {
        name: '알뜰폰 웹 플랫폼 및 어드민 운영·유지보수',
        meta: null,
        overview: 'Spring Boot & Thymeleaf 기반 웹 애플리케이션 개발',
        tasks: [
          {
            title: '3사 통신사 연동 개별 기능',
            items: [
              '유심 셀프개통 프로세스 개선',
              '명의변경, 회선정지·해지, 부가서비스 변경/추가, 핫빌 개발',
            ],
          },
          {
            title: '타 서비스 Third Party 연동',
            items: [
              '암호화 모듈을 이용한 타사 고객정보 연동 및 검증',
              'NH올원뱅크 X 프리티 제휴요금제 가입 프로세스 개발',
            ],
          },
          {
            title: '성능 및 안정성 개선',
            items: [
              '실시간요금조회 시 Redis 기반 캐싱 기능 구현',
              '본인인증 및 계좌인증 시 세션 단위 연속 호출 방지 로직 추가',
            ],
          },
          { title: 'CS 장애 대응', items: [] },
          {
            title: '배포 및 운영 환경 구축',
            items: ['Jenkins CI/CD 파이프라인 구성'],
          },
        ],
        achievements: [
          '연속적인 실시간요금조회로 인한 서버 부하 방지',
          '가입자 신규 서비스 추가',
          '올원뱅크 제휴서비스 추가',
        ],
        stack: ['Java', 'Spring Boot', 'MyBatis', 'Thymeleaf', 'Oracle', 'Nginx', 'Jenkins'],
      },
      {
        name: 'LGU+ 차세대 시스템 전환',
        meta: '약 4개월 · 팀 규모 2명 중 50% 담당',
        overview: 'MVNO API 연동',
        tasks: [
          {
            title: 'LGU+ 차세대 API 변경에 따른 약 30개 연동 API 전환',
            items: ['자사 플랫폼 셀프서비스 및 개통 프로세스 API 신규 규격 반영'],
          },
          {
            title: '연동 검증',
            items: ['통신사와 협업하여 연동 테스트 케이스 수행 및 결과 검증'],
          },
        ],
        achievements: ['연동 API 전환 및 운영 서비스 반영'],
        stack: ['Java', 'Spring Boot', 'MyBatis', 'Thymeleaf', 'Oracle', 'Jenkins'],
      },
      {
        name: 'KT Billing System 전환',
        meta: '약 4개월 · 팀 규모 2명 중 70% 담당',
        overview: 'MVNO API 연동',
        tasks: [
          {
            title: 'KT 셀프케어 API 전환에 따른 내부 API 구조 개선',
            items: ['청구서 조회, 납부방법 변경, 즉시수납, 실시간 요금조회 API 전환 및 운영 적용'],
          },
        ],
        achievements: ['연동 API 전환 및 운영 서비스 반영'],
        stack: ['Java', 'Spring Boot', 'MyBatis', 'Thymeleaf', 'Oracle', 'Jenkins'],
      },
    ],
  },
  {
    company: '교림소프트',
    team: 'SI사업부',
    period: '2020.06 ~ 2022.12',
    summary: '공공기관 SI 프로젝트 개발',
    duties: ['공공기관 웹 시스템 개발 및 유지보수'],
    projects: [
      {
        name: '한국고용정보원 온라인청년센터 운영 및 유지관리',
        meta: '약 1년 8개월 · 팀 규모 2명',
        overview: 'Spring Framework & JSP 기반 웹 애플리케이션 개발',
        tasks: [
          { title: '청년정책 검색', items: ['Wisenut Search Formula-1 기반 정책 검색 기능 구현'] },
          { title: '콘텐츠 전시 관리', items: ['청년정책 등록·수정'] },
          { title: '오픈API', items: ['사용자 인증키 관리', '청년정책 데이터 API 개발'] },
        ],
        achievements: [],
        stack: ['Java', 'JSP', 'Spring Framework', 'MyBatis', 'Oracle'],
      },
      {
        name: '한국보건복지인력개발원 차세대 교육관리통합시스템 구축',
        meta: '약 4개월 · 팀 규모 4명 중 20% 담당',
        overview: 'Spring Framework & JSP 기반 웹 애플리케이션 개발',
        tasks: [
          { title: 'LMS 시스템 기능 고도화 및 유지보수', items: [] },
          { title: 'Crownix Report 기반 수료증 출력 기능 구현', items: [] },
          { title: 'INNORIX WP 기반 대용량 파일 업로드 기능 개발', items: [] },
        ],
        achievements: [],
        stack: ['Java', 'JSP', 'Spring Framework', 'Oracle'],
      },
      {
        name: '한국문화예술교육진흥원 문화예술교육자원조사 시스템 구축',
        meta: '약 5개월 · 팀 규모 2명 중 20% 담당',
        overview: 'Spring Framework & JSP 기반 웹 애플리케이션 개발',
        tasks: [
          {
            title: '회원 가입 및 로그인',
            items: ['PASS 본인인증 API 연동한 회원가입 및 아이디/비밀번호 찾기 프로세스 구현'],
          },
          {
            title: '회원 일정 관리',
            items: ['달력 화면에서의 일일 출퇴근 시간 등록 기능 구현'],
          },
        ],
        achievements: [],
        stack: ['Java', 'JSP', 'Spring Framework', 'Oracle'],
      },
    ],
  },
]

const PERSONAL_PROJECTS = [
  {
    name: '뉴스 검색 서비스 (choi-search)',
    meta: '개인 프로젝트',
    overview: '네이버 뉴스를 수집하고 색인해서 빠르게 검색할 수 있는 개인 뉴스 검색 서비스',
    pipeline: ['choi-naver-crawler', 'DB / RabbitMQ', 'choi-indexer', 'choi-search'],
    pipelineDesc:
      'Python 크롤러가 네이버 뉴스를 수집해 DB에 저장하고, RabbitMQ 큐를 통해 색인 요청을 전달합니다. Spring Boot 기반의 choi-indexer가 이를 받아 Elasticsearch에 색인하면, choi-search가 검색 API를 호출해 화면에 보여줍니다.',
    features: ['키워드 전문(全文) 검색 (제목 + 본문)'],
    stackGroups: [
      { app: 'choi-search', role: '프론트엔드', items: ['React', 'Vite'] },
      { app: 'choi-indexer', role: '검색 API 서버', items: ['Spring Boot 3', 'Elasticsearch', 'DB', 'RabbitMQ'] },
      { app: 'choi-naver-crawler', role: '네이버 뉴스 크롤러', items: ['Python'] },
    ],
    links: [
      { label: '검색 데모 보기', to: '/news' },
      { label: '프로젝트 소개 보기', to: '/about' },
    ],
  },
]

const STACK_SUMMARY = [
  { group: 'Language', items: ['Java', 'Python'] },
  { group: 'Backend Framework', items: ['Spring Boot', 'Spring Framework', 'Spring Batch', 'FastAPI'] },
  { group: 'Persistence / ORM', items: ['MyBatis', 'JPA', 'SQLAlchemy'] },
  { group: 'Database', items: ['MSSQL', 'Oracle', 'Redis'] },
  { group: 'View / Template', items: ['Thymeleaf', 'JSP'] },
  { group: 'Search Engine', items: ['Elasticsearch'] },
  { group: '협업 및 문서화', items: ['Swagger'] },
  { group: 'Infra / CI-CD', items: ['Jenkins', 'Nginx'] },
]

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-header">
        <h3 className="project-name">{project.name}</h3>
        {project.meta && <span className="project-meta">{project.meta}</span>}
      </div>
      <p className="project-overview">{project.overview}</p>

      <div className="project-tasks">
        {project.tasks.map((task) => (
          <div key={task.title} className="project-task">
            <p className="project-task-title">{task.title}</p>
            {task.items.length > 0 && (
              <ul className="about-list">
                {task.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {project.achievements.length > 0 && (
        <div className="project-achievements">
          <p className="project-task-title">성과</p>
          <ul className="about-list">
            {project.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="stack-chips">
        {project.stack.map((item) => (
          <span key={item} className="stack-chip">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function PersonalProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-header">
        <h3 className="project-name">{project.name}</h3>
        {project.meta && <span className="project-meta">{project.meta}</span>}
      </div>
      <p className="project-overview">{project.overview}</p>

      <div className="pipeline">
        {project.pipeline.map((step, idx) => (
          <span key={step} className="pipeline-item">
            <span className="pipeline-step">{step}</span>
            {idx < project.pipeline.length - 1 && <span className="pipeline-arrow">→</span>}
          </span>
        ))}
      </div>
      <p className="pipeline-desc">{project.pipelineDesc}</p>

      <div className="project-tasks">
        <div className="project-task">
          <p className="project-task-title">주요 기능</p>
          <ul className="about-list">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="stack-groups">
        {project.stackGroups.map((g) => (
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

      <div className="project-links">
        {project.links.map((link) => (
          <Link key={link.to} to={link.to} className="nav-link nav-link--project">
            {link.label} →
          </Link>
        ))}
      </div>
    </div>
  )
}

function CareerCard({ career, open, onToggle }) {
  return (
    <div className="career-card">
      <button type="button" className="section-header career-header" onClick={onToggle}>
        <span className="section-title">
          {career.company}
          <span className="results-total"> · {career.team}</span>
        </span>
        <span className="career-period">{career.period}</span>
        <span className={`section-arrow ${open ? 'open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="section-body career-body">
          <p className="pipeline-desc">{career.summary}</p>
          <ul className="about-list career-duties">
            {career.duties.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <div className="project-list">
            {career.projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function PortfolioPage() {
  const [openSet, setOpenSet] = useState(() => new Set(CAREERS.map((_, idx) => idx)))

  const toggleCareer = (idx) => {
    setOpenSet((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) {
        next.delete(idx)
      } else {
        next.add(idx)
      }
      return next
    })
  }

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <a href="/" className="brand">
            <span className="brand-logo">👨‍💻</span>
            <span className="brand-name">최성훈</span>
          </a>
        </div>
      </header>

      <main className="page about-page portfolio-page">
        <section className="about-hero">
          <h1>백엔드 개발자 최성훈</h1>
          <p>
            뉴스미디어·통신·공공기관 도메인에서 API 서버 개발과 레거시 전환, 데이터 마이그레이션을
            수행해온 백엔드 개발자입니다.
          </p>
          <a href="mailto:blue920708@naver.com" className="portfolio-contact">
            blue920708@naver.com
          </a>
        </section>

        <section className="about-section">
          <h2>경력</h2>
          <div className="career-list">
            {CAREERS.map((career, idx) => (
              <CareerCard
                key={career.company}
                career={career}
                open={openSet.has(idx)}
                onToggle={() => toggleCareer(idx)}
              />
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2>개인 프로젝트</h2>
          <div className="project-list">
            {PERSONAL_PROJECTS.map((project) => (
              <PersonalProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2>핵심 기술 스택 (종합)</h2>
          <div className="stack-groups">
            {STACK_SUMMARY.map((g) => (
              <div key={g.group} className="stack-group">
                <div className="stack-group-header">
                  <span className="stack-app">{g.group}</span>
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

export default PortfolioPage
