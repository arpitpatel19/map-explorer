import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet"
import "leaflet/dist/leaflet.css"

function App() { 
  return (
    <MapContainer
    center={[24.5362, 81.3037]}
      zoom={13}
      style={{ height: "100vh", width: "100%" }}
    > 
  <TileLayer
     attribution='&copy; OpenStreetMap contributors'
     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
 />
 <Marker position={[24.5362,81.3037]}>
  <Tooltip>
    Rewa:The Land of White Tigers!
  </Tooltip>
 </Marker>
    </MapContainer>
  )
}

export default App