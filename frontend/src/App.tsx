import { useState } from 'react'
import Jobs from "./data/jobs.json"
import './App.css'
import JobList from './components/JobList'
import Searchbar from './components/Searchbar'
import Header from './components/Header'
import CitiesFilter from './components/CitiesFilter'

function App() {
  
const [query,SetQuery] = useState("")
const [CityFilter,SetCityFilter] = useState<string[]>([])

const normalizeCity = (city: string) => {
  const value = city.trim().toLowerCase();

  const aliases: Record<string, string> = {
    bangalore: "Bengaluru",
    bengaluru: "Bengaluru",
    pune: "Pune",
    gurgaon: "Gurugram",
    gurugram: "Gurugram",
  };

  return aliases[value] || city.trim();
};

const Cities = [...new Set(Jobs.map((job)=>normalizeCity(job.city)))]

const FilterJobs =Jobs.filter((job)=>{
  const matchesQuery = 
  job.title.toLowerCase().includes(query.toLowerCase()) 
||job.company.toLowerCase().includes(query.toLowerCase()) 
|| job.city.toLowerCase().includes(query.toLowerCase()) 
|| job.experience.toLowerCase().includes(query.toLowerCase())
const matchesCity =
    CityFilter.length === 0 ||
    CityFilter.includes(normalizeCity(job.city));
const exp = job.experience.trim().toLowerCase();
const matchesFresher =
  exp.includes("fresher") ||
  exp.includes("intern") ||
  exp.startsWith("0") ||
  exp.startsWith("1");
  return matchesQuery && matchesCity  && matchesFresher;
}
);
  return (
    <div className="max-w-7xl mx-auto p-10 h-full bg-gray-50">
   
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">

<Searchbar query={query} SetQuery={SetQuery}/>
<CitiesFilter Cities={Cities} CityFilter={CityFilter} SetCityFilter={SetCityFilter}/>
    </div>

   <JobList Jobs={FilterJobs} query={query} />
    </div>
  )
}

export default App
