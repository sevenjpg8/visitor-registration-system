
const API_URL = import.meta.env.VITE_API_URL;

export interface VisitCreate {
    full_name: string;
    document_number: string;
    visit_reason: string;
}

export interface Visit {
    id: number;
    full_name: string;
    document_number: string;
    visit_reason: string;
    created_at: string;
}

export async function createVisit(
    visit: VisitCreate
): Promise<{ message: string }> {
    const response = await fetch(`${API_URL}/api/visits`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(visit)
    });

    if (!response.ok) {
        throw new Error("Failed to register visit.");
    }

    return response.json();
}

export async function getVisits(): Promise<Visit[]> {
    const response = await fetch(`${API_URL}/api/visits`);

    if (!response.ok) {
        throw new Error("Failed to retrieve visits.");
    }

    return response.json();
}


export async function updateVisit(
    id: number,
    visit: VisitCreate
): Promise<{ message: string }> {
    const response = await fetch(`${API_URL}/api/visits/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(visit)
    });

    if (!response.ok) {
        throw new Error("Failed to update visit.");
    }

    return response.json();
}

export async function deleteVisit(
    id: number
): Promise<{ message: string }> {
    const response = await fetch(`${API_URL}/api/visits/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete visit.");
    }

    return response.json();
}
