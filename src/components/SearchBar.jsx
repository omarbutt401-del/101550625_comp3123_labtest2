import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <form className="search-bar" onSubmit={submit}>
      <input
        type="text"
        placeholder="Search city (e.g., Toronto)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="City name"
      />
      <button type="submit">Search</button>
    </form>
  );
}