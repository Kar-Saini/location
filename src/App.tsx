import { useEffect, useState } from "react";

type LocationData = {
  ip: string;
  success: boolean;
  type: string;
  continent: string;
  continent_code: string;
  country: string;
  country_code: string;
  region: string;
  region_code: string;
  city: string;
  latitude: number;
  longitude: number;
  postal: string;
  calling_code: string;
  capital: string;
  borders: string;
  is_eu: boolean;

  flag: {
    img: string;
    emoji: string;
    emoji_unicode: string;
  };

  connection: {
    asn: number;
    org: string;
    isp: string;
    domain: string;
  };

  timezone: {
    id: string;
    abbr: string;
    is_dst: boolean;
    offset: number;
    utc: string;
  };
};

function App() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLocation();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  async function fetchLocation() {
    try {
      setLoading(true);

      const response = await fetch("https://ipwho.is/");
      const data: LocationData = await response.json();

      if (!data.success) {
        setError("Unable to fetch location.");
        return;
      }

      setLocation(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch location.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h2>Fetching your location...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        padding: 30,
        fontFamily: "Arial",
        border: "1px solid #ddd",
        borderRadius: 12,
      }}
    >
      <h1>🌍 IP Location Information</h1>

      {location && (
        <>
          <hr />

          <h2>General</h2>

          <p>
            <strong>IP:</strong> {location.ip}
          </p>
          <p>
            <strong>Type:</strong> {location.type}
          </p>
          <p>
            <strong>Continent:</strong> {location.continent}
          </p>
          <p>
            <strong>Country:</strong> {location.flag.emoji} {location.country}
          </p>
          <p>
            <strong>State:</strong> {location.region}
          </p>
          <p>
            <strong>City:</strong> {location.city}
          </p>
          <p>
            <strong>Postal Code:</strong> {location.postal}
          </p>
          <p>
            <strong>Capital:</strong> {location.capital}
          </p>
          <p>
            <strong>Latitude:</strong> {location.latitude}
          </p>
          <p>
            <strong>Longitude:</strong> {location.longitude}
          </p>

          <a
            href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            📍 Open in Google Maps
          </a>

          <hr />

          <h2>Connection</h2>

          <p>
            <strong>ISP:</strong> {location.connection.isp}
          </p>
          <p>
            <strong>Organization:</strong> {location.connection.org}
          </p>
          <p>
            <strong>ASN:</strong> {location.connection.asn}
          </p>
          <p>
            <strong>Domain:</strong> {location.connection.domain}
          </p>

          <hr />

          <h2>Timezone</h2>

          <p>
            <strong>Timezone:</strong> {location.timezone.id}
          </p>
          <p>
            <strong>Abbreviation:</strong> {location.timezone.abbr}
          </p>
          <p>
            <strong>UTC:</strong> {location.timezone.utc}
          </p>
          <p>
            <strong>Offset:</strong> {location.timezone.offset}
          </p>

          <hr />

          <h2>Other</h2>

          <p>
            <strong>Calling Code:</strong> +{location.calling_code}
          </p>
          <p>
            <strong>European Union:</strong> {location.is_eu ? "Yes" : "No"}
          </p>
          <p>
            <strong>Borders:</strong> {location.borders}
          </p>

          <hr />

          <h2>Flag</h2>

          <img src={location.flag.img} alt={location.country} width={120} />

          <p style={{ fontSize: 30 }}>{location.flag.emoji}</p>
        </>
      )}
    </div>
  );
}

export default App;
