"use client";

import Calculadora from "./Calculadora";
import CalcEmailForm from "./CalcEmailForm";

/* /calculadora: la calculadora de la home + "Recibe tu resultado por correo".
   Vive en cliente porque pasa una función (render prop) a Calculadora. */
export default function CalculadoraConCorreo() {
  return <Calculadora extra={(v) => <CalcEmailForm valores={v} />} />;
}
