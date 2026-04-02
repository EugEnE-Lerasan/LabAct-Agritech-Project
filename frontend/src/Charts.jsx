import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid
} from "recharts";

function Charts({ sensors }) {

  const chartData = sensors.map((s, index) => ({
    name: s.crop_name + " " + (index + 1),
    moisture: Number(s.soil_moisture),
    temperature: Number(s.soil_temperature),
    humidity: Number(s.humidity),
  }));

  return (
    <div style={{marginTop:"30px"}}>

      <h2 style={{marginBottom:"20px"}}>Sensor Analytics</h2>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(350px,1fr))",
        gap:"20px"
      }}>

        <div style={{background:"#1e293b",padding:"20px",borderRadius:"10px"}}>
          <h3>Soil Moisture</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Line type="monotone" dataKey="moisture" stroke="#22c55e"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{background:"#1e293b",padding:"20px",borderRadius:"10px"}}>
          <h3>Temperature</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Line type="monotone" dataKey="temperature" stroke="#ef4444"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{background:"#1e293b",padding:"20px",borderRadius:"10px"}}>
          <h3>Humidity</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Bar dataKey="humidity" fill="#3b82f6"/>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default Charts;