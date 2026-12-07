export interface CityFilterProps {
 Cities: string[];
  CityFilter: string[];
SetCityFilter: React.Dispatch<
    React.SetStateAction<string[]>
  >;
}