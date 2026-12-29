
import type { Visit } from "../services/visitService";

interface VisitTableProps {
    visits: Visit[];
    loading: boolean;
    highlightId: number | null;
    onEdit: (visit: Visit) => void;
    onDelete: (visit: Visit) => void;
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
    highlightId,
    onEdit,
    onDelete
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
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                width="18"
                                height="18"
                                fill="none"
                                stroke="#0062ec"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 20h9" />
                                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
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
                                    <th>Acciones</th>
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

                                        <td>
                                            <div className="visit-actions">
                                                <button
                                                    type="button"
                                                    className="edit-visit-button"
                                                    onClick={() => onEdit(visit)}
                                                    aria-label={`Editar visita de ${visit.full_name}`}
                                                    title={`Editar visita de ${visit.full_name}`}
                                                >
                                                    {/* Conserva aquí tu icono de lápiz actual */}
                                                    <span className="edit-icon" aria-hidden="true">✎</span>
                                                </button>

                                                <button
                                                    type="button"
                                                    className="delete-visit-button"
                                                    onClick={() => onDelete(visit)}
                                                    aria-label={`Eliminar visita de ${visit.full_name}`}
                                                    title={`Eliminar visita de ${visit.full_name}`}
                                                >
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        width="18"
                                                        height="18"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.8"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        aria-hidden="true"
                                                    >
                                                        <path d="M3 6h18" />
                                                        <path d="M8 6V4h8v2" />
                                                        <path d="m19 6-1 14H6L5 6" />
                                                        <path d="M10 11v5M14 11v5" />
                                                    </svg>
                                                </button>
                                            </div>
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
