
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
  updateVisit,
  deleteVisit,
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

  const [editingVisit, setEditingVisit] = useState<Visit | null>(null);
  const [deletingVisit, setDeletingVisit] = useState<Visit | null>(null);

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

  const handleEditVisit = (visit: Visit) => {
    setEditingVisit(visit);
    setError("");
    setSuccess("");
  };

  const handleCancelEdit = () => {
    setEditingVisit(null);
    setError("");
    setSuccess("");
  };

  const handleUpdateVisit = async (visit: VisitCreate) => {
    if (!editingVisit) return;

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await updateVisit(editingVisit.id, visit);

      setSuccess("La visita se actualizó correctamente.");
      setEditingVisit(null);

      try {
        const data = await getVisits();
        setVisits(data);
        setHighlightId(editingVisit.id);
      } catch {
        setError(
          "La visita se actualizó, pero no se pudo actualizar la tabla."
        );
      }
    } catch {
      setError("No se pudo actualizar la visita. Inténtalo nuevamente.");
      throw new Error("Visit update failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteVisit = (visit: Visit) => {
    setDeletingVisit(visit);
    setError("");
    setSuccess("");
  };

  const confirmDeleteVisit = async () => {
    if (!deletingVisit) return;

    const visit = deletingVisit;

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await deleteVisit(visit.id);

      setSuccess(`La visita de ${visit.full_name} se eliminó correctamente.`);
      setDeletingVisit(null);

      if (editingVisit?.id === visit.id) {
        setEditingVisit(null);
      }

      try {
        const data = await getVisits();
        setVisits(data);
      } catch {
        setError(
          "La visita se eliminó, pero no se pudo actualizar la tabla."
        );
      }
    } catch {
      setError("No se pudo eliminar la visita. Inténtalo nuevamente.");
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
              onSubmit={
                editingVisit
                  ? handleUpdateVisit
                  : handleRegisterVisit
              }
              loading={submitting}
              editingVisit={editingVisit}
              onCancelEdit={handleCancelEdit}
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
              onEdit={handleEditVisit}
              onDelete={handleDeleteVisit}
            />
          </section>
        </div>
            </main>

      {deletingVisit && (
        <div className="delete-modal-overlay">
          <div
            className="delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
          >
            <div className="delete-modal-icon">
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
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
            </div>

            <h2 id="delete-modal-title">¿Eliminar esta visita?</h2>

            <p>
              Estás a punto de eliminar el registro de{" "}
              <strong>{deletingVisit.full_name}</strong>.
              Esta acción no se puede deshacer.
            </p>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="delete-modal-cancel"
                onClick={() => setDeletingVisit(null)}
                disabled={submitting}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="delete-modal-confirm"
                onClick={confirmDeleteVisit}
                disabled={submitting}
              >
                {submitting ? "Eliminando..." : "Sí, eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
