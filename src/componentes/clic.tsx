import type { ItemProps } from "../interfaces/Itemprops";
import ClicContador from "../hooks/ClicContador";
import { BotonContador } from "./BotonContador";

export const Item: React.FC<ItemProps> = ({
    nombre,
    cantidad
}) => {   

    const {
        contador,
        incremento,
        decremento,
    } = ClicContador(cantidad);
    return (
        <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
            <div>
                <h3 className="font-semibold text-gray-800">
                    {nombre}
                </h3>
            </div>
            <BotonContador incremento={incremento} decremento={decremento} cantidad={contador} />
        </div>
    );
}