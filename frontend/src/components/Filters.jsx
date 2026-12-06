import { Search } from "lucide-react";

export default function Filters({
  search,
  setSearch,
  filter,
  setFilter
}) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={18} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search seat ID..."
        />
      </div>

      <select
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      >
        <option value="all">All seats</option>
        <option value="available">Available</option>
        <option value="occupied">Occupied</option>
        <option value="outlet">Has outlet</option>
      </select>
    </div>
  );
}
