import React, { useState } from 'react'
import type { CityFilterProps } from '../types/city';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';

function CitiesFilter({Cities,CityFilter,SetCityFilter}: CityFilterProps) {
     const [isOpen, setIsOpen] = useState(false);
   const handleCityChange = (city: string) => {
    if (CityFilter.includes(city)) {
      SetCityFilter(
        CityFilter.filter((c) => c !== city)
      );
    } else {
      SetCityFilter([...CityFilter, city]);
    }
  };
    return (
  <div className="relative shirnk-0">
<button onClick={() => setIsOpen(!isOpen)} className='flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer'>
      Cities
 {isOpen ?  <ChevronUp/>:<ChevronDown/>}
    </button>
{isOpen && (
  <div className="absolute  w-64 bg-white border border-gray-100 rounded-2xl shadow-lg p-4 mt-2 z-50">

    {Cities.map((city) => (
      <label key={city} className="flex items-center gap-2.5 py-1.5 text-sm text-gray-700 cursor-pointer hover:text-gray-900">
        <input
          type="checkbox"
          checked={CityFilter.includes(city)}
          onChange={() => {
            if (CityFilter.includes(city)) {
              SetCityFilter(
                CityFilter.filter((c) => c !== city)
              );
            } else {
              SetCityFilter([...CityFilter, city]);
            }
          }}
        />
        {city}
      </label>
    ))}

  </div>
)}
      
    </div>
    
  )
}

export default CitiesFilter