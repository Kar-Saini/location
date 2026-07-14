import { useEffect, useState } from "react";

type LocationData = {
  query: string;
  country: string;
  countryCode: string;
  regionName: string;
  city: string;
  zip: string;
  lat: number;
  lon: number;
  timezone: string;
  isp: string;
  org: string;
  as: string;
};

function App() {
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<LocationData | null>(null);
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

      const res = await fetch("http://ip-api.com/json/?fields=61439");

      const data = await res.json();

      console.log(data);

      if (data.status === "fail") {
        setError(data.message);
        return;
      }

      setLocation(data);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch location.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "700px",
        margin: "40px auto",
      }}
    >
      <h1>IP Location Demo</h1>

      {loading && <h2>Fetching location...</h2>}

      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {location && (
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
            lineHeight: 1.8,
          }}
        >
          <h2>Detected Information</h2>

          <p>
            <strong>IP:</strong> {location.query}
          </p>

          <p>
            <strong>Country:</strong> {location.country}
          </p>

          <p>
            <strong>Country Code:</strong> {location.countryCode}
          </p>

          <p>
            <strong>State:</strong> {location.regionName}
          </p>

          <p>
            <strong>City:</strong> {location.city}
          </p>

          <p>
            <strong>ZIP:</strong> {location.zip}
          </p>

          <p>
            <strong>Latitude:</strong> {location.lat}
          </p>

          <p>
            <strong>Longitude:</strong> {location.lon}
          </p>

          <p>
            <strong>Timezone:</strong> {location.timezone}
          </p>

          <p>
            <strong>ISP:</strong> {location.isp}
          </p>

          <p>
            <strong>Organization:</strong> {location.org}
          </p>

          <p>
            <strong>AS:</strong> {location.as}
          </p>

          <hr />

          <a
            href={`https://www.google.com/maps?q=${location.lat},${location.lon}`}
            target="_blank"
            rel="noreferrer"
          >
            Open Approximate Location in Google Maps
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
