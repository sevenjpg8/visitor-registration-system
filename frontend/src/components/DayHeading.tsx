
import { useEffect, useState } from "react";

interface TodayParts {
    day: string;
    monthShort: string;
    full: string;
}

function getTodayParts(): TodayParts {
    const now = new Date();

    return {
        day: new Intl.DateTimeFormat("es-PE", {
            day: "numeric",
            timeZone: "America/Lima"
        }).format(now),

        monthShort: new Intl.DateTimeFormat("es-PE", {
            month: "short",
            timeZone: "America/Lima"
        })
            .format(now)
            .replace(".", ""),

        full: new Intl.DateTimeFormat("es-PE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "America/Lima"
        }).format(now)
    };
}

function DayHeading() {
    const [today, setToday] = useState<TodayParts | null>(null);

    useEffect(() => {
        setToday(getTodayParts());
    }, []);

    return (
        <header className="day-heading">
            <div className="calendar-card" aria-hidden="true">
                {today ? (
                    <>
                        <span className="calendar-month">
                            {today.monthShort}
                        </span>

                        <span className="calendar-day">
                            {today.day}
                        </span>
                    </>
                ) : (
                    <span className="calendar-loading" />
                )}
            </div>

            <div className="day-heading-information">
                <h1 id="visitas-hoy">Visitas de hoy</h1>

                <p>
                    {today ? today.full : "\u00A0"}
                </p>
            </div>
        </header>
    );
}

export default DayHeading;
