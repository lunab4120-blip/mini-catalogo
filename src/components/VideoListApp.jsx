import { VideoApp } from "./VideoApp.jsx"

export const VideoListApp = ({ videos, emptyHeading }) => {

    let heading;

    if (videos.length > 0) {

        if (videos.length === 1) {
            heading = `${videos.length} video`
        } else {
            heading = `${videos.length} videos`
        }

    } else {
        heading = emptyHeading
    }

    return (
        <section style={{
            display: "flex",
            flexDirection: "column",
            gap: "30px"
        }}>

            <h2>{heading}</h2>


            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "30px",
                padding: "10px"
            }}>
                {
                    videos.map((video) => (
                        <VideoApp key={video.id} video={video} />
                    ))
                }
            </div>
        </section>
    )
}