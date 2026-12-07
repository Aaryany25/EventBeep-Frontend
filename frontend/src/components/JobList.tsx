import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import JobCard from './JobCard'
// import Jobs from "../data/jobs.json"
import type { Job } from '../types/job'

const JOBS_PER_PAGE = 9

function getPageNumbers(currentPage: number, totalPages: number): (number | '...')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages: (number | '...')[] = [1]
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  if (start > 2) pages.push('...')
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < totalPages - 1) pages.push('...')

  pages.push(totalPages)
  return pages
}

function JobList({ Jobs, query }: { Jobs: Job[]; query: string }) {
  const filterKey = `${query}::${Jobs.length}`
  const [pageState, setPageState] = useState({ page: 1, key: filterKey })

  const currentPage = pageState.key === filterKey ? pageState.page : 1
  const totalPages = Math.max(1, Math.ceil(Jobs.length / JOBS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * JOBS_PER_PAGE
  const paginatedJobs = Jobs.slice(startIndex, startIndex + JOBS_PER_PAGE)
  const pageNumbers = getPageNumbers(safePage, totalPages)

  const goToPage = (page: number) => {
    setPageState({ page, key: filterKey })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {Jobs.length === 0 ? (
        <div className="text-center text-lg font-semibold h-screen mt-20">
          No jobs found
        </div>
      ) : (
        <>
          <div className="text-sm font-medium text-gray-500 mb-4">
            {Jobs.length} jobs found
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-center gap-2 mt-10 pb-6"
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              {pageNumbers.map((page, index) =>
                page === '...' ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-2 py-2 text-sm text-gray-400 select-none"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-current={page === safePage ? 'page' : undefined}
                    className={`min-w-9 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      page === safePage
                        ? 'bg-black text-white'
                        : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </>
      )}
    </>
  )
}

export default JobList