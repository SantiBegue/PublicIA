
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white mt-auto">
            <div className="container mx-auto py-4 px-4 md:px-8 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Analizador de Licitaciones. Todos los derechos reservados.</p>
                <p className="mt-1">Potenciado por IA para un análisis inteligente.</p>
            </div>
        </footer>
    );
};
