
# Sequence Diagram - Retrieve Daily Visits

```mermaid
sequenceDiagram
    actor Operator
    participant React as React Frontend
    participant API as FastAPI Routes
    participant Service as Visit Service
    participant Repo as Visit Repository
    participant SP as MySQL Stored Procedure
    participant DB as MySQL Database

    Operator->>React: Open Visitor Registration System
    React->>API: GET /api/visits
    API->>Service: list_today_visits()
    Service->>Repo: get_visits()
    Repo->>SP: CALL sp_get_visits()
    SP->>DB: SELECT today's visits
    DB-->>SP: Visit records
    SP-->>Repo: Visit records
    Repo-->>Service: Visit list
    Service-->>API: Visit list
    API-->>React: HTTP 200 OK
    React-->>Operator: Display daily visits

    alt No visits found
        React-->>Operator: Display empty state
    end
```
