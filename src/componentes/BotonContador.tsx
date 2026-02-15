import type { BotonContadorProps } from "../interfaces/BotonContadorProps";

export const BotonContador: React.FC<BotonContadorProps> = ({
    incremento,
    decremento,
    cantidad,
}) => {
    return (
        <div className="flex items-center justify-center gap-3">
            <button className="w-50 h-10 flex items-center justify-center rounded-full bg-white hover:bg-yellow-400 disabled:opacity-40 disabled:cursor-not-allowed" onClick={decremento}>
                -
            </button>
            <span className="text-center font-semibold text-white text-8xl"> {cantidad} </span>
            <button className="w-50 h-10 flex items-center justify-center rounded-2xl bg-white text-black hover:bg-cyan-600" onClick={incremento}>
                +
            </button>
        </div>
    );
};