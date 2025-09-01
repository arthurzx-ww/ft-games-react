import { GamesCard } from "../../components/gamesCard";
import { Container, Content, ContentCard } from "./styles";

export const Home = () => {
  const games = [
    {
      _id: { $oid: "689e74428d8beb88a0bee583" },
      title: "Bully",
      description:
        "Bully é um jogo de ação e aventura desenvolvido pela Rockstar Games, lançado originalmente em 2006 para PlayStation 2 e, posteriormente, para outras plataformas como PlayStation 4, Xbox 360, PC e dispositivos móveis.",
      category: "Action",
      urlImage:
        "https://images.ctfassets.net/wn7ipiv9ue5v/4yb8h87qRjvnQRno2GHAeE/522e872bc1d5fcf56e84bdce0821c610/BULLY_SE_FOB_1212x1497_LOGO_V01.jpg",
      urlVideo: "https://www.youtube.com/embed/yqkynwFs9Hs",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689e757d9b12497d21611f3f" },
      title: "Red dead Redemption 2",
      description:
        "Lançado em 2018 pela Rockstar Games, Red Dead Redemption 2 é muito mais do que um simples jogo de ação e aventura. Ambientado no final do século XIX, durante o crepúsculo da era dos bandidos, o título mergulha os jogadores em uma experiência única de sobrevivência, lealdade e redenção.",
      category: "Action",
      urlImage:
        "https://gameshopdl.com.br/wp-content/uploads/2023/06/red-dead-repemption-2-ultimate-edition-xbox-one-codi-digital-conta-compartilhadas-midia-digital-xbox-one-series-s-como-usar.jpg",
      urlVideo: "https://www.youtube.com/embed/WDvFz2LL1WI",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f87f07f4773d94dfe9dbb" },
      title: "GTA San Andreas",
      description:
        "Lançado em 2004 pela Rockstar Games, Grand Theft Auto: San Andreas é um dos jogos mais icônicos da história dos videogames. Com um mundo aberto expansivo e uma narrativa envolvente, o jogo se passa no fictício estado de San Andreas",
      category: "Action",
      urlImage:
        "https://upload.wikimedia.org/wikipedia/pt/d/d3/Grand_Theft_Auto_San_Andreas_capa.png",
      urlVideo: "https://www.youtube.com/embed/nyk1xKCVFZo",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f88f4ad583ffe092739f9" },
      title: "GTA V",
      description:
        "Grand Theft Auto V (GTA V) é um jogo de ação e aventura desenvolvido pela Rockstar North e lançado pela Rockstar Games em 2013. Disponível para várias plataformas, incluindo PlayStation, Xbox e PC, GTA V se passa no fictício estado de San Andreas, que é uma recriação do sul da Califórnia.",
      category: "Action",
      urlImage:
        "https://cdn.awsli.com.br/2500x2500/53/53761/produto/13497017/9264ffb307.jpg",
      urlVideo: "https://www.youtube.com/embed/dnSTk7wCtAM",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f8a583f153659a86ea772" },
      title: "Red Dead Redemption",
      description:
        "Red Dead Redemption é um jogo de ação e aventura de mundo aberto desenvolvido pela Rockstar San Diego e lançado pela Rockstar Games em 2010. O jogo se passa no final do século XIX, em um cenário inspirado no Velho Oeste dos Estados Unidos.",
      category: "Action",
      urlImage:
        "https://www.google.com/url?sa=i&url=https%3A%2F%2Fpt.wikipedia.org%2Fwiki%2FRed_Dead_Redemption&psig=AOvVaw3DaiPJjGGbR9YvY31VJmqI&ust=1755372442986000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMC4rIvGjY8DFQAAAAAdAAAAABAE",
      urlVideo: "https://www.youtube.com/embed/-o7rES_3ymA",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f8c32cf8b93ab0161bdf4" },
      title: "Gta Vice City",
      description:
        "GTA: Vice City é um jogo de ação e aventura lançado em 2002 pela Rockstar Games, sendo o sexto título da série Grand Theft Auto. Ele se passa na década de 1980, em uma cidade fictícia chamada Vice City, que é inspirada em Miami, nos Estados Unidos.",
      category: "Action",
      urlImage:
        "https://upload.wikimedia.org/wikipedia/pt/thumb/6/68/Grand_Theft_Auto_Vice_City_capa.png/250px-Grand_Theft_Auto_Vice_City_capa.png",
      urlVideo: "https://www.youtube.com/embed/m8oQllwqw_I",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f8d8d96cecbd361f4b5d6" },
      title: "Red Dead Revolver",
      description:
        "Red Dead Revolver é um jogo de ação e aventura desenvolvido pela Rockstar San Diego e lançado em 2004. O título é o precursor da famosa série Red Dead, e se passa no Velho Oeste, em um cenário repleto de tiroteios, vingança e heróis endurecidos pela vida.",
      category: "Action",
      urlImage:
        "https://upload.wikimedia.org/wikipedia/pt/thumb/c/c1/Red_Dead_Revolver_Coverart.jpg/270px-Red_Dead_Revolver_Coverart.jpg",
      urlVideo: "https://www.youtube.com/embed/Y4NPIO1IVZE",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f8ec602a3d01827c2feed" },
      title: "God Of War 1",
      description:
        "God of War é um jogo de ação e aventura desenvolvido pela Santa Monica Studio e lançado em 2005, sendo o primeiro título da franquia. A história segue Kratos, um guerreiro espartano, que busca vingança contra Ares, o deus grego da guerra, por ter manipulado sua vida e feito com que ele cometesse atrocidades contra sua própria família.",
      category: "Action",
      urlImage:
        "https://m.media-amazon.com/images/I/91r-UP3xV7L._UF1000,1000_QL80_.jpg",
      urlVideo: "https://www.youtube.com/embed/jZkX3LJDeYQ",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f8f9ee2837f15c1ea0165" },
      title: "God Of War 2",
      description:
        "God of War II é um jogo de ação e aventura desenvolvido pela Santa Monica Studio e lançado em 2007 exclusivamente para o PlayStation 2. Ele é a sequência de God of War (2005) e continua a história de Kratos, o guerreiro espartano, agora conhecido como o Deus da Guerra, que busca vingança contra os deuses do Olimpo após ser traído por Zeus.",
      category: "Action",
      urlImage:
        "https://m.media-amazon.com/images/I/71JKbKWJBVL._UF1000,1000_QL80_.jpg",
      urlVideo: "https://www.youtube.com/embed/oe0OmX9hINA",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f9062976c3c5a0935cb20" },
      title: "God Of War 3",
      description:
        "God of War III é um jogo de ação e aventura desenvolvido pela Santa Monica Studio e lançado para o PlayStation 3 em 2010. É o terceiro título principal da série God of War e serve como um encerramento épico da trilogia que segue o protagonista Kratos em sua busca por vingança contra os deuses do Olimpo.",
      category: "Action",
      urlImage:
        "https://cdn.awsli.com.br/800x800/53/53761/produto/13245227/27df8efc31.jpg",
      urlVideo: "https://www.youtube.com/embed/qKogMfIAAkY",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f92673c5a1ab44a533c0b" },
      title: "God of War Ascension",
      description:
        'God of War: Ascension é um jogo de ação e aventura desenvolvido pela Santa Monica Studio e lançado em 2013, sendo uma prequela da série God of War. O título segue a história de Kratos antes de se tornar o "Deus da Guerra", mostrando sua jornada de redenção após a perda de sua família e sua luta contra os próprios demônios internos.',
      category: "Action",
      urlImage:
        "https://upload.wikimedia.org/wikipedia/pt/3/38/God_of_War_Ascension_capa.png",
      urlVideo: "https://www.youtube.com/embed/VJMK8oFY1rA",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f943d5a1f69536bba485d" },
      title: "God Of War Ragnarok",
      description:
        "God of War Ragnarok é um jogo de ação e aventura desenvolvido pela Santa Monica Studio e lançado em 2022, exclusivo para PlayStation 4 e PlayStation 5. Ele é a sequência direta de God of War (2018) e dá continuidade à história de Kratos, o Deus da Guerra, e seu filho Atreus.",
      category: "Action",
      urlImage:
        "https://upload.wikimedia.org/wikipedia/pt/a/a5/God_of_War_Ragnar%C3%B6k_capa.jpg",
      urlVideo: "https://www.youtube.com/embed/dIQGI36BxDE",
      __v: { $numberInt: "0" },
    },

    {
      _id: { $oid: "689f95077ed8236bff803ab1" },
      title: "The Order 1886",
      description:
        "The Order: 1886 é um jogo de ação e tiro em terceira pessoa desenvolvido pela Ready at Dawn e publicado pela Sony Computer Entertainment. Lançado em 2015 para o PlayStation 4, o jogo se passa em uma versão alternativa do Londres vitoriano, onde a história mistura elementos de ficção científica e mitologia com a Revolução Industrial.",
      category: "Adventure",
      urlImage:
        "https://upload.wikimedia.org/wikipedia/pt/0/00/The_Order_1886_Cover_Art.png",
      urlVideo: "https://www.youtube.com/embed/2FK8dgzW0o8",
      __v: { $numberInt: "0" },
    },
  ];
  return (
    <Container>
      <Content>
        <h1>Jogos da Rockstar</h1>
        <ContentCard>
          {games.map((game, index) => (
            <GamesCard
              key={index}
              urlImage={game.urlImage}
              title={game.title}
            />
          ))}
        </ContentCard>
      </Content>
    </Container>
  );
};
