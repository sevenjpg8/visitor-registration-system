
import { useEffect, useState } from "react";

function Clock() {
    const [time, setTime] = useState("--:--");

    useEffect(() => {
        const updateTime = () => {
            setTime(
                new Intl.DateTimeFormat("es-PE", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                    timeZone: "America/Lima"
                }).format(new Date())
            );
        };

        updateTime();

        const interval = setInterval(updateTime, 15000);

        return () => clearInterval(interval);
    }, []);

    return <span className="header-clock">{time}</span>;
}

export default Clock;
