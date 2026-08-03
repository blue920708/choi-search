import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

const CATEGORIES = ['전체', '정치', '경제', '사회', '생활/문화', '세계', 'IT/과학', '오피니언']

const CATEGORY_COLORS = {
  '정치': '#4a6cf7',
  '경제': '#2fa562',
  '사회': '#f0a020',
  '생활/문화': '#a855f7',
  '세계': '#06b6d4',
  'IT/과학': '#6366f1',
  '오피니언': '#6b7280',
}

const PAGE_SIZE = 10

const DEFAULT_DATE = '2026-07-27'
const LAST_COLLECTED_DATE = '2026-07-27'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

async function fetchNews(params) {
  const res = await fetch(`${API_BASE_URL}/search?${params.toString()}`)
  const data = await res.json()

  if (data.code !== 0) {
    throw new Error(data.msg || '요청에 실패했습니다.')
  }

  return {
    results: data.result?.res ?? [],
    total: data.result?.total ?? 0,
  }
}

function CategoryBadge({ category }) {
  return (
    <span className="badge" style={{ backgroundColor: CATEGORY_COLORS[category] || '#6b7280' }}>
      {category}
    </span>
  )
}

function NewsCard({ item }) {
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="result-title">
      {item.title}
    </a>
  )
}

function RollingList({ results }) {
  return (
    <div className="rolling">
      <div className="rolling-track">
        {[...results, ...results].map((item, idx) => (
          <div key={`${item.url ?? idx}-${idx}`} className="rolling-item">
            <NewsCard item={item} />
            <div className="result-meta">
              <CategoryBadge category={item.category} />
              <span className="result-date">{item.date}</span>
            </div>
            <p className="result-content">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  return (
    <div className="pagination">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        이전
      </button>
      <span className="pagination-page">
        {page} / {totalPages}
      </span>
      <button type="button" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        다음
      </button>
    </div>
  )
}

function ResultSection({
  accent,
  title,
  live,
  open,
  onToggle,
  loading,
  error,
  results,
  total,
  showTotal = true,
  layout = 'list',
  emptyMessage,
  page,
  totalPages,
  onPageChange,
}) {
  return (
    <div className={`section section--${accent}`}>
      <button type="button" className="section-header" onClick={onToggle}>
        <span className="section-title">
          <span className={`section-dot ${live ? 'live' : ''}`} aria-hidden="true" />
          {title}
          {showTotal && !loading && !error && <span className="results-total"> 총 {total}건</span>}
        </span>
        <span className={`section-arrow ${open ? 'open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="section-body">
          {error && <p className="message error">{error}</p>}

          {!error && !loading && results.length === 0 && (
            <p className="message">{emptyMessage}</p>
          )}

          {!error && results.length > 0 && layout === 'marquee' && (
            <RollingList results={results} />
          )}

          {!error && results.length > 0 && layout === 'list' && (
            <ul className="result-list">
              {results.map((item, idx) => (
                <li key={item.url ?? idx} className="result-item">
                  <NewsCard item={item} />
                  <div className="result-meta">
                    <CategoryBadge category={item.category} />
                    <span className="result-date">{item.date}</span>
                  </div>
                  <p className="result-content">{item.content}</p>
                </li>
              ))}
            </ul>
          )}

          {!error && layout === 'list' && page != null && (
            <Pagination page={page} totalPages={totalPages} onChange={onPageChange} />
          )}
        </div>
      )}
    </div>
  )
}

function SearchPage() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('전체')
  const [date, setDate] = useState(DEFAULT_DATE)

  const [recentResults, setRecentResults] = useState([])
  const [recentLoading, setRecentLoading] = useState(false)
  const [recentError, setRecentError] = useState(null)
  const [recentOpen, setRecentOpen] = useState(true)
  const [totalCollected, setTotalCollected] = useState(0)

  const [searchResults, setSearchResults] = useState([])
  const [searchTotal, setSearchTotal] = useState(0)
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState(null)
  const [searched, setSearched] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const loadRecent = async () => {
      setRecentLoading(true)
      setRecentError(null)
      try {
        const { results, total } = await fetchNews(new URLSearchParams({ sort: 'desc', size: '10' }))
        setRecentResults(results)
        setTotalCollected(total)
      } catch (e) {
        setRecentError(e.message || '최근 뉴스를 불러오지 못했습니다.')
      } finally {
        setRecentLoading(false)
      }
    }

    loadRecent()
  }, [])

  useEffect(() => {
    runSearch({ page: 1 })
  }, [])

  const runSearch = async (overrides = {}) => {
    const searchCategory = overrides.category ?? category
    const searchDate = overrides.date ?? date
    const searchPage = overrides.page ?? page

    setSearchLoading(true)
    setSearchError(null)

    try {
      const params = new URLSearchParams()
      if (keyword.trim()) params.set('keyword', keyword.trim())
      if (searchCategory !== '전체') params.set('category', searchCategory)
      if (searchDate) {
        params.set('start_date', searchDate)
        params.set('end_date', searchDate)
      }
      params.set('size', String(PAGE_SIZE))
      params.set('page', String(searchPage))

      const { results, total } = await fetchNews(params)
      setSearchResults(results)
      setSearchTotal(total)
    } catch (e) {
      setSearchError(e.message || '검색 중 오류가 발생했습니다.')
      setSearchResults([])
      setSearchTotal(0)
    } finally {
      setSearchLoading(false)
      setSearched(true)
      setSearchOpen(true)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setPage(1)
    runSearch({ page: 1 })
  }

  const onCategoryClick = (c) => {
    setCategory(c)
    setPage(1)
    runSearch({ category: c, page: 1 })
  }

  const onDateChange = (e) => {
    const nextDate = e.target.value
    setDate(nextDate)
    setPage(1)
    runSearch({ date: nextDate, page: 1 })
  }

  const onPageChange = (nextPage) => {
    setPage(nextPage)
    runSearch({ page: nextPage })
  }

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <a href="/" className="brand">
            <span className="brand-logo">📰</span>
            <span className="brand-name">뉴스</span>
          </a>

          <form className="search-bar" onSubmit={onSubmit}>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="궁금한 뉴스를 검색해보세요"
              className="search-input"
            />
            <button type="submit" className="search-button" disabled={searchLoading}>
              {searchLoading ? '검색 중...' : '검색'}
            </button>
          </form>

          <Link to="/about" className="nav-link">
            프로젝트 소개
          </Link>
          <Link to="/" className="nav-link">
            포트폴리오
          </Link>
        </div>

        <nav className="category-nav">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`category-chip ${category === c ? 'active' : ''}`}
              onClick={() => onCategoryClick(c)}
            >
              {c}
            </button>
          ))}
        </nav>
      </header>

      <main className="page">
        <div className="filter-bar">
          <span className="filter-label">날짜</span>
          <input
            type="date"
            value={date}
            onChange={onDateChange}
            className="filter-date"
          />
          <span className="collected-count">
            총 {totalCollected.toLocaleString()}개의 데이터가 수집되었습니다 (최종 수집일자 {LAST_COLLECTED_DATE})
          </span>
        </div>

        {searched && (
          <ResultSection
            accent="search"
            title="검색 결과"
            open={searchOpen}
            onToggle={() => setSearchOpen((v) => !v)}
            loading={searchLoading}
            error={searchError}
            results={searchResults}
            total={searchTotal}
            emptyMessage="검색 결과가 없습니다."
            page={page}
            totalPages={Math.max(1, Math.ceil(searchTotal / PAGE_SIZE))}
            onPageChange={onPageChange}
          />
        )}

        <ResultSection
          accent="recent"
          title="최근 뉴스"
          live
          open={recentOpen}
          onToggle={() => setRecentOpen((v) => !v)}
          loading={recentLoading}
          error={recentError}
          results={recentResults}
          showTotal={false}
          layout="marquee"
          emptyMessage="최근 뉴스가 없습니다."
        />

        <footer className="footer">
          <span>개발자 최성훈</span>
          <span>·</span>
          <a href="mailto:blue920708@naver.com">blue920708@naver.com</a>
        </footer>
      </main>
    </div>
  )
}

export default SearchPage
