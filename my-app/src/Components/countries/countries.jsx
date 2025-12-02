import CountryCard from "../countryCard/countryCard";

export default function Countries({ countries }) {
  return (
    <div
      className="countryWrapper"
      style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
    >
      {countries.map((country, index) => (
        <CountryCard key={index} name={country.common} flag={country.png} />
      ))}
    </div>
  );
}
