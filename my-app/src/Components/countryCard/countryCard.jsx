export default function CountryCard({ name, flag }) {
  return (
    <div className = "countryCard"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid black",
        borderRadius: "4px",
        gap: "4px",
        height: "200px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img
        src={flag}
        alt={name}
        className="countryFlag"
        style={{ width: "75px", height: "75px" }}
      />
      <h2 className="countryName">{name}</h2>
    </div>
  );
}
