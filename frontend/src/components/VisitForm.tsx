
import { useState, type FormEvent } from "react";
import type { VisitCreate } from "../services/visitService";

interface VisitFormProps {
    onSubmit: (visit: VisitCreate) => Promise<void>;
    loading: boolean;
}

const VISIT_REASONS = [
    "Apertura de cuenta",
    "Reclamo",
    "Asesoría",
    "Consulta"
];

function VisitForm({ onSubmit, loading }: VisitFormProps) {
    const [fullName, setFullName] = useState("");
    const [documentNumber, setDocumentNumber] = useState("");
    const [visitReason, setVisitReason] = useState("");
    const [formError, setFormError] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFormError("");

        const visit: VisitCreate = {
            full_name: fullName.trim(),
            document_number: documentNumber.trim(),
            visit_reason: visitReason
        };

        if (!visit.full_name || !visit.document_number || !visit.visit_reason) {
            setFormError("Completa todos los campos antes de continuar.");
            return;
        }

        try {
            await onSubmit(visit);

            setFullName("");
            setDocumentNumber("");
            setVisitReason("");
        } catch {
            // The parent component handles submission errors.
        }
    };

    return (
        <section className="visit-form-card">
            <div className="form-card-heading">
                <div className="form-heading-icon" aria-hidden="true">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                    >
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                </div>

                <div>
                    <h2>Nueva visita</h2>
                    <p>Registra los datos del visitante</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="visit-form">
                <div className="form-group">
                    <label htmlFor="fullName">Nombre completo</label>

                    <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        maxLength={150}
                        required
                        autoComplete="name"
                        placeholder="Ej. Juan Pérez García"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="documentNumber">Número de documento</label>

                    <input
                        id="documentNumber"
                        type="text"
                        value={documentNumber}
                        onChange={(event) => setDocumentNumber(event.target.value)}
                        maxLength={20}
                        required
                        autoComplete="off"
                        placeholder="Ingresa el documento"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="visitReason">Motivo de visita</label>

                    <select
                        id="visitReason"
                        value={visitReason}
                        onChange={(event) => setVisitReason(event.target.value)}
                        required
                        disabled={loading}
                    >
                        <option value="">Selecciona un motivo</option>

                        {VISIT_REASONS.map((reason) => (
                            <option key={reason} value={reason}>
                                {reason}
                            </option>
                        ))}
                    </select>
                </div>

                {formError && (
                    <p className="form-error-message" role="alert">
                        {formError}
                    </p>
                )}

                <button
                    type="submit"
                    className="register-visit-button"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span className="button-spinner" />
                            Registrando...
                        </>
                    ) : (
                        <>
                            <span aria-hidden="true">+</span>
                            Registrar visita
                        </>
                    )}
                </button>

                <p className="form-footnote">
                    La fecha y hora se registran automáticamente.
                </p>
            </form>
        </section>
    );
}

export default VisitForm;
