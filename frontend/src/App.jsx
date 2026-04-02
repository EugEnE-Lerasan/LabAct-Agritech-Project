import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Charts from "./Charts";

function App() {
  const [sensors, setSensors] = useState([]);

  const [formData, setFormData] = useState({
    crop_name: "",
    soil_moisture: "",
    soil_temperature: "",
    humidity: "",
  });

  useEffect(() => {
    fetchSensors();
  }, []);

  const fetchSensors = () => {
    axios
      .get("http://127.0.0.1:8000/api/sensors/")
      .then((res) => setSensors(res.data))
      .catch((err) => console.error(err));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/api/sensors/", formData)
      .then(() => {
        fetchSensors();
        setFormData({
          crop_name: "",
          soil_moisture: "",
          soil_temperature: "",
          humidity: "",
        });
      })
      .catch((err) => console.error(err));
  };

  const totalSensors = sensors.length;

  const avgMoisture =
    sensors.length > 0
      ? (
          sensors.reduce(
            (total, item) => total + Number(item.soil_moisture || 0),
            0
          ) / sensors.length
        ).toFixed(1)
      : 0;

  const avgTemperature =
    sensors.length > 0
      ? (
          sensors.reduce(
            (total, item) => total + Number(item.soil_temperature || 0),
            0
          ) / sensors.length
        ).toFixed(1)
      : 0;

  const highRiskCount = sensors.filter(
    (item) =>
      String(item.disease_risk).toLowerCase() === "high" ||
      String(item.disease_risk).toLowerCase() === "severe"
  ).length;

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-badge">🌾 AgriTech Monitoring System</div>
        <h1>Farm Sensor Dashboard</h1>
        <p>
          Monitor crop conditions, record sensor readings, and track disease
          risk in one place.
        </p>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📦</span>
          <div>
            <p className="stat-label">Total Records</p>
            <h3>{totalSensors}</h3>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">💧</span>
          <div>
            <p className="stat-label">Avg Moisture</p>
            <h3>{avgMoisture}%</h3>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🌡️</span>
          <div>
            <p className="stat-label">Avg Temperature</p>
            <h3>{avgTemperature}°C</h3>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">⚠️</span>
          <div>
            <p className="stat-label">High Risk</p>
            <h3>{highRiskCount}</h3>
          </div>
        </div>
      </section>

      <section className="panel form-panel">
        <div className="section-header">
          <h2>Add Sensor Data</h2>
          <p>Enter a new farm reading below.</p>
        </div>

        <form className="sensor-form" onSubmit={handleSubmit}>
          <input
            name="crop_name"
            placeholder="Crop Name"
            value={formData.crop_name}
            onChange={handleChange}
            required
          />

          <input
            name="soil_moisture"
            type="number"
            step="0.1"
            placeholder="Soil Moisture (%)"
            value={formData.soil_moisture}
            onChange={handleChange}
            required
          />

          <input
            name="soil_temperature"
            type="number"
            step="0.1"
            placeholder="Soil Temperature (°C)"
            value={formData.soil_temperature}
            onChange={handleChange}
            required
          />

          <input
            name="humidity"
            type="number"
            step="0.1"
            placeholder="Humidity (%)"
            value={formData.humidity}
            onChange={handleChange}
            required
          />

          <button type="submit">Add Data</button>
        </form>
      </section>

      <section className="panel">
        <div className="section-header">
          <h2>Sensor Records</h2>
          <p>Latest crop monitoring entries from your database.</p>
        </div>

        {sensors.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <h3>No sensor data yet</h3>
            <p>Add your first record using the form above.</p>
          </div>
        ) : (
          <div className="sensor-grid">
            {sensors.map((sensor) => (
              <div key={sensor.id} className="sensor-card">
                <div className="card-top">
                  <div>
                    <p className="card-label">Crop</p>
                    <h3>{sensor.crop_name}</h3>
                  </div>

                  <span
                    className={`risk-badge ${String(
                      sensor.disease_risk
                    ).toLowerCase()}`}
                  >
                    {sensor.disease_risk}
                  </span>
                </div>

                <div className="card-values">
                  <div className="value-item">
                    <span>💧</span>
                    <div>
                      <p>Soil Moisture</p>
                      <h4>{sensor.soil_moisture}%</h4>
                    </div>
                  </div>

                  <div className="value-item">
                    <span>🌡️</span>
                    <div>
                      <p>Soil Temperature</p>
                      <h4>{sensor.soil_temperature}°C</h4>
                    </div>
                  </div>

                  <div className="value-item">
                    <span>💨</span>
                    <div>
                      <p>Humidity</p>
                      <h4>{sensor.humidity}%</h4>
                    </div>
                  </div>

                  <div className="value-item">
                    <span>🩺</span>
                    <div>
                      <p>Disease Risk</p>
                      <h4>{sensor.disease_risk}</h4>
                    </div>
                  </div>

                  <div className="value-item advice-item">
                    <span>🚿</span>
                    <div>
                      <p>Irrigation Advice</p>
                      <h4>{sensor.irrigation_advice}</h4>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <Charts sensors={sensors} />
    </div>
  );
}

export default App;