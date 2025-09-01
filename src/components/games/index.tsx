import { Container, Content, ContentVideo, ContentTexto } from "./styles";

import Seta from "../../assets/seta-left.png";

type VideoProps = {
  title: string;
  description: string;
  videoId: string;
};

export const Games = ({ videoId, title, description }: VideoProps) => {
  return (
    <Container>
      <Content>
        <ContentVideo>
          <div>
            <a href="../index.html">
              <img className="card-img" src={Seta} width="30" alt="seta" />
            </a>
          </div>
          <iframe
            className="video"
            width="1100"
            height="685"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          ></iframe>
        </ContentVideo>
        <ContentTexto>
          <h2>{title}</h2>

          <p>{description}</p>
        </ContentTexto>
      </Content>
    </Container>
  );
};
