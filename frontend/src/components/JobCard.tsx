import React from 'react'
import Tags from './Tags'
import type { Job } from '../types/job'
import { Bookmark } from 'lucide-react'
import { useState } from 'react'




function JobCard({job}: {job: Job}) {
    const [isSaved, setIsSaved] = useState(false)
  return (
    <div className="bg-white w-full rounded-2xl h-full flex flex-col justify-between shadow-sm border border-gray-100 p-8   ">
          <div className='flex items-center justify-between mb-6'>
            <div className='uppercase w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center p-2 overflow-hidden shrink-0'> {job.company.trim().charAt(0)}</div>
           <button
            type="button"
            onClick={() => setIsSaved((prev) => !prev)}
            className="flex items-center gap-1.5  text-xs font-medium p-4 rounded-full transition-colors cursor-pointer"
          >
            {/* <span>{isSaved ? 'Saved' : 'Save'}</span> */}
            <Bookmark
              className={`w-7.5 h-7.5 ${isSaved ? 'fill-current' : ''}`}
            />
          </button>
           
          </div>
        <div className="flex items-center gap-5 mb-1.5">
        
       <div className="text-base font-semibold text-gray-900 ">{job.company}</div>
       <p className='text-xs text-gray-400 font-normal'>{job.posted_on}</p>
        </div>
        <div className="text-2xl mb-4 font-bold text-gray-900 text-tracking-tight">{job.title}</div>
        <div className="flex gap-2 flex-wrap items-center mb-10 ">
            <Tags data={job.experience} />
        </div>
        <p className='border-t border-gray-200 mb-5'></p> 
        <div className='flex items-center justify-between'>
          <p className='capitalize text-lg text-gray-500'>{job.city}</p>
            {/* <Tags data={job.city} /> */}
  <button className="bg-black text-white px-4 py-2 rounded-lg  hover:shadow-md"><a href={job.url}>Apply Now</a></button>

        </div>
      
    </div>
  )
}

export default JobCard