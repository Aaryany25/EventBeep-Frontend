import { Search } from 'lucide-react'
import React from 'react'

function Searchbar({query,SetQuery}: {query: string, SetQuery: React.Dispatch<React.SetStateAction<string>>}) {
  return (
    <div className="relative flex-1">
      <input
        type="text"
        placeholder="Search jobs..."
        value={query}
        onChange={(e) => SetQuery(e.target.value)}
        className="w-full bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 text-sm rounded-xl py-2.5 pl-10 pr-4 shadow-sm focus:outline-none focus:border-gray-400 transition-colors"
      />
      <Search className='w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none'/>
    </div>
  )
}

export default Searchbar