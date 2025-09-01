import styled from "styled-components";

export const Container = styled.article`
  width: 200px;
  height: 380px;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  .card-img {
    width: 200px;
    height: 300px;
    min-width: 200px;
    display: flex;
    max-height: 300px;
  }
  .jogo-img {
    max-width: 100%;
    object-fit: cover;
    border-radius: 10px;
    height: 300px;
  }
  .jogo-texto {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .jogo-nome {
    font-size: 1rem;
    text-align: center;
    color: white;
  }
  .jogo-button {
    padding: 1rem 1.5rem;
    background: rgb(21, 83, 197);
    display: flex;
    align-items: center;
    color: white;
    text-decoration: none;
    font-size: 1rem;
    font-weight: bold;
    justify-content: center;
    border-radius: 10px;
    transition: all 0.4s;
  }
  .jogo-button:hover {
    transform: scale(1.2);
  }
`;
