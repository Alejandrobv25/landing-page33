import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import frison from "../../img/frison.jpg";
import lusitano from "../../img/lusitano.jpg";
import pre from "../../img/pre.jpg";
import shire from "../../img/shire.jpg";
import { Navbar } from "./navbar";
import { Jumbotron } from "./jumbotron";
import { Card } from "./card";
import { Footer } from "./footer";

//create your first component
const horses = [
  {
    name: "Odin",
    description:
      "Elegante y majestuoso, perfecto si buscas un paseo tranquilo pero lleno de estilo. Ideal para quienes quieren su primera experiencia con un caballo imponente pero dócil.",
    image: frison,
    id: 1,
  },
  {
    name: "Atlas",
    description:
      "El gigante más tierno de la cuadra. Fuerte, paciente y súper tranquilo, perfecto si es tu primera vez montando. Ideal para niños o para quienes quieren seguridad total en el paseo.",
    image: shire,
    id: 2,
  },
  {
    name: "Luz",
    description:
      "Orgulloso y con mucha energía, ideal para quienes buscan un caballo con carácter y movimientos espectaculares. Perfecto si quieres sentir la pasión de montar un verdadero pura raza.",
    image: pre,
    id: 3,
  },
  {
    name: "Fuego",
    description:
      "Valiente y cariñoso, siempre crea una conexión especial con su jinete. Ideal para jinetes que quieren confianza y diversión en cada salida.",
    image: lusitano,
    id: 4,
  },
];

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="text-center mt-4">
        <Jumbotron />
      </div>
      <div className="container my-4">
        <div className="row g-4 justify-content-center">
          {horses.map((item) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
              key={item.id}
            >
              <Card
                tittle={item.name}
                description={item.description}
                image={item.image}
              />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
