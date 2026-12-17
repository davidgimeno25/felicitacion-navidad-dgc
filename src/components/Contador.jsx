import { useState, useEffect } from 'react';

export default function Contador({ anio }) {
    const [horas, setHoras] = useState(0);

    useEffect(() => {
        const navidad = new Date(anio, 11, 25);
        const diferencia = navidad - new Date();

        setHoras(Math.max(0, Math.floor(diferencia / 3600000)));
    }, [anio]);

    return (
        <h2>
            Quedan {Math.floor(horas / 24)} días y {horas % 24} horas para Navidad
        </h2>
    );
}