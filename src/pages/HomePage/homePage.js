import "./HomePage.css";
import divisao from "../../assets/Divisão.svg";
import linha4 from "../../assets/linha4.svg";
import { CarouselRoom, CarouselExp } from "../../components/Carousel/carousel";

const URL = "http://localhost:3001";

const HomePage = () => {
  return (
    <div>
      {/* Seção principal */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Aqui, o relógio se rende ao <br /> seu compasso
          </h1>
          <p>Um hotel que é menos lugar, mais estado de espírito</p>
        </div>
      </section>

      <img src={divisao} alt="Divisao" className="divisao" />

      {/* Seção dos quartos */}
      <section id="quartos" className="rooms-section">
        <div className="rooms-content">
          <h2>Quartos</h2>
          <p>Onde o sono vira ritual</p>
          <CarouselRoom />
        </div>
      </section>

      <img src={linha4} alt="Divisor" className="wave-divider" />

      {/* Seção de experiencias */}
      <section id="experiencias" className="experiences-section">
        <div className="experiences-content">
          <h2>Programamos encontros com o inesperado</h2>
          <p>Aqui, até o ócio tem roteiro.</p>
          <CarouselExp />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
