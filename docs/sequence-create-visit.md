
# Sequence Diagram - Register Visit

```mermaid

sequenceDiagram
    actor Operator
    participant React as React Frontend
    participant API as FastAPI Routes
    participant Service as Visit Service
    participant Repo as Visit Repository
    participant SP as MySQL Stored Procedure
    participant DB as MySQL Database

    Operator->>React: Complete form and click Save
    React->>React: Validate required fields and formats

    alt Invalid frontend data
        React-->>Operator: Display validation errors
    else Valid frontend data
        React->>API: POST /api/visits
        API->>API: Validate VisitCreate schema

        alt Invalid request
            API-->>React: HTTP 422 Unprocessable Entity
            React-->>Operator: Display validation errors
        else Valid request
            API->>Service: register_visit(data)
            Service->>Repo: create_visit(data)
            Repo->>SP: CALL sp_create_visit(...)
            SP->>DB: INSERT visit record
            DB-->>SP: Execution result
            SP-->>Repo: Procedure completed
            Repo-->>Service: Operation completed
            Service-->>API: Registration completed
            API-->>React: HTTP 201 Created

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
            React-->>Operator: Display updated table
        end
    end
```
