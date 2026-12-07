import React from 'react'

function Tags({data}: {data: string}) {
  return (
    <div className="text-xs font-medium bg-gray-100 w-fit px-4 py-1.5 rounded-md text-gray-800 mb-10  ">
      {data}
    </div>
  )
}

export default Tags