import React from "react";

export const Jumbotron = () => {
  return (
    <div className="jumbotron text-center p-4">
      <h1 className="display-4">¡Bienvenido a Nuestras Aventuras a Caballo!</h1>
      <p className="lead">
        Descubre la alegría de montar a caballo con nosotros. Ya seas
        principiante o jinete experimentado, tenemos algo para ti.
      </p>
      <hr className="my-4" />
      <p>
        Acompáñanos en experiencias inolvidables en la naturaleza, creando lazos
        con estos magníficos animales.
      </p>
      <a className="my-btn" href="#" role="button">
        Saber más
      </a>
    </div>
  );
};
