export default function SearchBar({ search, setSearch }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "20px",
      }}
    >
      <input
        type="text"
        value={search}
        style={{
          width: "40%",
          height: "30px",
          textAlign: "center",
          fontSize: "20px",
        }}
        placeholder="search for countries"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
