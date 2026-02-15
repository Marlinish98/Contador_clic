import { useState } from "react";
import type { Contador } from "../interfaces/Contador";

const ClicContador = (ValorInicial:number = 0): Contador => {

    const ValorInicialSeguro = Math.max(0,ValorInicial);
    const [contador,setContador] = useState<number>(ValorInicialSeguro);

    const incremento = () => setContador(prev => prev + 1);
    const decremento = () => setContador(prev => (prev > 0 ? prev - 1:0));
    const reinicio = () => setContador(ValorInicial);


    return{
        contador,
        reinicio,
        incremento,
        decremento,
        
    }
}

export default ClicContador;