import { BotonContador } from "./BotonContador";
import ClicContador from "../hooks/ClicContador";

const Main: React.FC = () => {
    const {
        reinicio,
        contador,
        incremento,
        decremento,
    } = ClicContador();
    return (
        <main className="bg-gray-800 min-h-screen flex flex-col items-center justify-center">
            <header className="space-y-6">
                <div>
                    <h1 className="text-white text-2xl font-bold text-center">Bienvenido</h1>
                    <h1 className="text-white text-5xl font-bold text-center">
                        Contador de Clic
                    </h1>
                </div>
                <div>
                    <BotonContador
                        cantidad={contador}
                        incremento={incremento}
                        decremento={decremento}
                    />
                </div>
                <div className="flex justify-center">
                    <button className="bg-red-600 text-white text-4xl font-medium p-3 mt-5 w-60 rounded-2xl hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed" onClick={reinicio}>Reset </button>


                </div>
            </header>

        </main>
    )
};

export default Main;