import "./carousel.css";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import Experiences from "./experiences.js";

const URL = "http://localhost:3001";

export const CarouselRoom = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1300, settings: { slidesToShow: 2 } },
      { breakpoint: 700, settings: { slidesToShow: 1 } },
    ],
  };

  const [rooms, setRooms] = useState([]);

  // Busca os quartos do backend ao carregar a página
  useEffect(() => {
    fetch(`${URL}/api/quartos`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) setRooms(data.data);
      })
      .catch((err) => console.error("Erro ao buscar quartos:", err));
  }, []);

  return (
    <div className="rooms-content">
      <Slider {...settings}>
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <img src={room.imagem_url} alt={room.nome} className="room-image" />
            <div className="room-info">
              <h3>{room.nome}</h3>
              <p>{room.descricao}</p>
              <Link to={`/reserva/${room.id}`} className="reserve-btn">
                Detalhes
              </Link>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export const CarouselExp = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1300, settings: { slidesToShow: 2 } },
      { breakpoint: 700, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Slider {...settings}>
      {Experiences.map((exp, idx) => (
        <div className="experience-card" key={idx}>
          <img src={exp.image} alt={exp.title} className="experience-image" />
          <div className="experience-overlay">
            <div className="experience-time">
              Horário
              <br />
              {exp.time}
            </div>
            <h3>{exp.title}</h3>
            <p>{exp.description}</p>
          </div>
        </div>
      ))}
    </Slider>
  );
};
