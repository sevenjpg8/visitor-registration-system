
import type { Visit } from "../services/visitService";

interface VisitTableProps {
    visits: Visit[];
    loading: boolean;
    highlightId: number | null;
}

function formatTime(dateTime: string): string {
    return new Intl.DateTimeFormat("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Lima"
    }).format(new Date(dateTime));
}

function getReasonClass(reason: string): string {
    switch (reason) {
        case "Reclamo":
            return "reason-badge reason-complaint";
        case "Asesoría":
            return "reason-badge reason-advisory";
        case "Apertura de cuenta":
            return "reason-badge reason-account";
        case "Consulta":
            return "reason-badge reason-consultation";
        default:
            return "reason-badge";
    }
}

function VisitTable({
    visits,
    loading,
    highlightId
}: VisitTableProps) {
    return (
        <section className="visit-table-section">
            <div className="visit-table-container">
                {loading ? (
                    <div className="table-state">
                        <span className="loading-indicator" />
                        <p>Cargando visitas...</p>
                    </div>
                ) : visits.length === 0 ? (
                    <div className="table-state empty-state">
                        <div className="empty-state-icon" aria-hidden="true">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <rect x="3" y="4" width="18" height="17" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                                <path d="M9 15h6" />
                            </svg>
                        </div>
                        <h3>No hay visitas registradas</h3>
                        <p>
                            Las visitas registradas durante el día aparecerán aquí.
                        </p>
                    </div>
                ) : (
                    <div className="table-scroll">
                        <table className="visits-table">
                            <thead>
                                <tr>
                                    <th>Hora</th>
                                    <th>Visitante</th>
                                    <th>Documento</th>
                                    <th>Motivo</th>
                                </tr>
                            </thead>

                            <tbody>
                                {visits.map((visit) => (
                                    <tr
                                        key={visit.id}
                                        className={
                                            visit.id === highlightId
                                                ? "highlighted-row"
                                                : ""
                                        }
                                    >
                                        <td className="visit-time">
                                            {formatTime(visit.created_at)}
                                        </td>

                                        <td className="visitor-name">
                                            {visit.full_name}
                                        </td>

                                        <td className="visitor-document">
                                            {visit.document_number}
                                        </td>

                                        <td>
                                            <span className={getReasonClass(visit.visit_reason)}>
                                                {visit.visit_reason}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}

export default VisitTable;
