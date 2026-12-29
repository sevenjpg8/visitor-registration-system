
export type VisitReason =
    | "Reclamo"
    | "Asesoría"
    | "Apertura de cuenta"
    | "Consulta";

export type ReasonFilter = VisitReason | "all";

export type ReasonCounts = Record<ReasonFilter, number>;

interface VisitSearchProps {
    query: string;
    onQueryChange: (value: string) => void;
    reason: ReasonFilter;
    onReasonChange: (value: ReasonFilter) => void;
    counts: ReasonCounts;
    visibleCount: number;
}

const VISIT_REASONS: VisitReason[] = [
    "Reclamo",
    "Asesoría",
    "Apertura de cuenta",
    "Consulta"
];

function VisitSearch({
    query,
    onQueryChange,
    reason,
    onReasonChange,
    counts,
    visibleCount
}: VisitSearchProps) {
    const filtering = query.trim() !== "" || reason !== "all";

    const filters: ReasonFilter[] = ["all", ...VISIT_REASONS];

    const labels: Record<ReasonFilter, string> = {
        all: "Todas",
        Reclamo: "Reclamo",
        Asesoría: "Asesoría",
        "Apertura de cuenta": "Apertura de cuenta",
        Consulta: "Consulta"
    };

    return (
        <div className="visit-search-container">

            <div className="search-input-container">
                <svg
                    viewBox="0 0 24 24"
                    className="search-icon"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m16 16 4 4" />
                </svg>

                <label htmlFor="visit-search" className="sr-only">
                    Buscar visitas
                </label>

                <input
                    id="visit-search"
                    type="search"
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder="Buscar por nombre, documento o motivo"
                    autoComplete="off"
                />

                {query && (
                    <button
                        type="button"
                        className="clear-search-button"
                        onClick={() => onQueryChange("")}
                        aria-label="Limpiar búsqueda"
                    >
                        ×
                    </button>
                )}
            </div>

            <div className="visit-filter-row">
                <div
                    className="visit-filter-chips"
                    role="group"
                    aria-label="Filtrar por motivo"
                >
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            className={`filter-chip ${
                                reason === filter ? "active" : ""
                            }`}
                            onClick={() => onReasonChange(filter)}
                            aria-pressed={reason === filter}
                        >
                            {labels[filter]}

                            <span className="filter-count">
                                {counts[filter]}
                            </span>
                        </button>
                    ))}
                </div>

                <p className="visit-count" role="status" aria-live="polite">
                    {filtering ? (
                        <>
                            Mostrando <strong>{visibleCount}</strong> de{" "}
                            {counts.all} visitas
                        </>
                    ) : (
                        <>
                            {counts.all}{" "}
                            {counts.all === 1
                                ? "visita registrada hoy"
                                : "visitas registradas hoy"}
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}

export default VisitSearch;
