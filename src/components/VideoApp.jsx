import { ThumbnailApp } from "./ThumbnailApp.jsx";

export const VideoApp = ({ video }) => {

    return (
        <div style={{
            border: "1px, solid, black",
            borderRadius: "15px"
        }}>
            <ThumbnailApp video={video} />
            <a href={video.url} target="_blank"><h3>{video.title}</h3></a>
            <p>{video.description}</p>
            <p>Duración {video.duration}</p>
        </div>
    )
}