import { VideoListApp } from "./components/VideoListApp.jsx";
import { misVideos } from "./helpers/datos.js"


const App = () => {
  const Videos = misVideos;
  return (
    <div style={{
      display: "flex",
      margin: "auto",
    }}>
      <VideoListApp videos={Videos} emptyHeading="No hay videos todavía" />
    </div>
  )
}

export default App 