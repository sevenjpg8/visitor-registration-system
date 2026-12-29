
import { useCallback, useEffect, useMemo, useState } from "react";

import SiteHeader from "./components/SiteHeader";
import DayHeading from "./components/DayHeading";
import VisitForm from "./components/VisitForm";
import VisitSearch, {
    type ReasonCounts,
    type ReasonFilter
} from "./components/VisitSearch";
import VisitTable from "./components/VisitTable";

import {
    createVisit,
    getVisits,
    type Visit,
    type VisitCreate
} from "./services/visitService";

import "./App.css";

const EMPTY_COUNTS: ReasonCounts = {
    all: 0,
    Reclamo: 0,
    Asesoría: 0,
    "Apertura de cuenta": 0,
    Consulta: 0
};

function App() {
    const [visits, setVisits] = useState<Visit[]>([]);
    const [loadingVisits, setLoadingVisits] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [searchQuery, setSearchQuery] = useState("");
    const [reasonFilter, setReasonFilter] = useState<ReasonFilter>("all");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [highlightId, setHighlightId] = useState<number | null>(null);

    const loadVisits = useCallback(async () => {
        try {
            const data = await getVisits();
            setVisits(data);
            setError("");
        } catch {
            setError("No se pudieron cargar las visitas de hoy.");
        } finally {
            setLoadingVisits(false);
        }
    }, []);

    useEffect(() => {
        loadVisits();
    }, [loadVisits]);

    useEffect(() => {
        if (highlightId === null) return;

        const timeout = window.setTimeout(() => {
            setHighlightId(null);
        }, 4000);

        return () => window.clearTimeout(timeout);
    }, [highlightId]);

    const handleRegisterVisit = async (visit: VisitCreate) => {
        setSubmitting(true);
        setError("");
        setSuccess("");

        try {
            await createVisit(visit);

            setSuccess("La visita se registró correctamente.");

            try {
                const data = await getVisits();
                setVisits(data);
                setHighlightId(data[0]?.id ?? null);
            } catch {
                setError(
                    "La visita se registró, pero no se pudo actualizar la tabla."
                );
            }
        } catch {
            setError("No se pudo registrar la visita. Inténtalo nuevamente.");
            throw new Error("Visit registration failed.");
        } finally {
            setSubmitting(false);
        }
    };

    const counts = useMemo(() => {
        const result: ReasonCounts = { ...EMPTY_COUNTS };

        for (const visit of visits) {
            result.all++;

            const reason = visit.visit_reason as ReasonFilter;

            if (reason !== "all" && reason in result) {
                result[reason]++;
            }
        }

        return result;
    }, [visits]);

    const filteredVisits = useMemo(() => {
        const query = searchQuery.trim().toLocaleLowerCase("es-PE");

        return visits.filter((visit) => {
            const matchesQuery =
                visit.full_name.toLocaleLowerCase("es-PE").includes(query) ||
                visit.document_number.toLocaleLowerCase("es-PE").includes(query) ||
                visit.visit_reason.toLocaleLowerCase("es-PE").includes(query);

            const matchesReason =
                reasonFilter === "all" ||
                visit.visit_reason === reasonFilter;

            return matchesQuery && matchesReason;
        });
    }, [visits, searchQuery, reasonFilter]);

    return (
        <div className="app-shell">
            <SiteHeader />

            <main className="main-content">
                <div className="visit-board-layout">
                    <aside className="visit-board-sidebar">
                        <VisitForm
                            onSubmit={handleRegisterVisit}
                            loading={submitting}
                        />
                    </aside>

                    <section className="visit-board-main">
                        <DayHeading />

                        {success && (
                            <p className="success-message" role="status">
                                {success}
                            </p>
                        )}

                        {error && (
                            <p className="error-message" role="alert">
                                {error}
                            </p>
                        )}

                        <VisitSearch
                            query={searchQuery}
                            onQueryChange={setSearchQuery}
                            reason={reasonFilter}
                            onReasonChange={setReasonFilter}
                            counts={counts}
                            visibleCount={filteredVisits.length}
                        />

                        <VisitTable
                            visits={filteredVisits}
                            loading={loadingVisits}
                            highlightId={highlightId}
                        />
                    </section>
                </div>
            </main>
        </div>
    );
}

export default App;
