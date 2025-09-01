import { Container } from "./styles";

import rdr2 from "../../assets/red2.avif";

type GamesProps = {
  urlImage: string;
  title: string;
};

export const GamesCard = ({ urlImage, title }: GamesProps) => {
  return (
    <Container>
      <div className="card-img">
        <img src={urlImage} alt="" className="jogo-img" />
      </div>
      <div className="jogo-texto">
        <h2 className="jogo-nome">{title}</h2>
        <a className="jogo-button" href="./jogos/red-dead-2.html">
          Saber mais
        </a>
      </div>
    </Container>
  );
};
