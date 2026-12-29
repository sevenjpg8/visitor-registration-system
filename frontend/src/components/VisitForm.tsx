
import { useEffect, useState, type FormEvent } from "react";
import type { Visit, VisitCreate } from "../services/visitService";

interface VisitFormProps {
    onSubmit: (visit: VisitCreate) => Promise<void>;
    loading: boolean;
    editingVisit: Visit | null;
    onCancelEdit: () => void;
}

const VISIT_REASONS = [
    "Apertura de cuenta",
    "Reclamo",
    "Asesoría",
    "Consulta"
];

// Regular expressions for validating visitor names and document numbers.
const NAME_REGEX = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/;

const DOCUMENT_REGEX = /^[A-Za-z0-9]+$/;

function VisitForm({
    onSubmit,
    loading,
    editingVisit,
    onCancelEdit
}: VisitFormProps) {
    const [fullName, setFullName] = useState("");
    const [documentNumber, setDocumentNumber] = useState("");
    const [visitReason, setVisitReason] = useState("");
    const [formError, setFormError] = useState("");

    useEffect(() => {
        if (editingVisit) {
            setFullName(editingVisit.full_name);
            setDocumentNumber(editingVisit.document_number);
            setVisitReason(editingVisit.visit_reason);
        } else {
            setFullName("");
            setDocumentNumber("");
            setVisitReason("");
        }

        setFormError("");
    }, [editingVisit]);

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

        if (!NAME_REGEX.test(visit.full_name)) {
            setFormError(
                "El nombre solo puede contener letras, espacios, guiones y apóstrofes."
            );
            return;
        }

        if (!DOCUMENT_REGEX.test(visit.document_number)) {
            setFormError(
                "El documento solo puede contener letras y números, sin espacios."
            );
            return;
        }

        try {
            await onSubmit(visit);

            if (!editingVisit) {
                setFullName("");
                setDocumentNumber("");
                setVisitReason("");
            }
        } catch {
            // The parent component handles submission errors.
        }
    };

    const handleCancel = () => {
        onCancelEdit();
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
                        {editingVisit ? (
                            <path d="m16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
                        ) : (
                            <path d="M12 5v14M5 12h14" />
                        )}
                    </svg>
                </div>

                <div>
                    <h2>{editingVisit ? "Editar visita" : "Nueva visita"}</h2>
                    <p>
                        {editingVisit
                            ? "Modifica los datos del visitante"
                            : "Registra los datos del visitante"}
                    </p>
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
                            {editingVisit ? "Guardando..." : "Registrando..."}
                        </>
                    ) : (
                        <>
                            <span aria-hidden="true">
                                {editingVisit ? "✓" : "+"}
                            </span>
                            {editingVisit ? "Guardar cambios" : "Registrar visita"}
                        </>
                    )}
                </button>

                {editingVisit && (
                    <button
                        type="button"
                        className="cancel-edit-button"
                        onClick={handleCancel}
                        disabled={loading}
                    >
                        Cancelar edición
                    </button>
                )}

                <p className="form-footnote">
                    La fecha y hora se registran automáticamente.
                </p>
            </form>
        </section>
    );
}

export default VisitForm;
