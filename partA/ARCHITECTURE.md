# Architecture Overview

We are utilizing a simple 3-tier architecture following the MVC (Model-View-Controller) pattern, though "View" is replaced by JSON responses (REST API).

## Mermaid Diagram

```mermaid
graph TD
    Client[Client / Postman] -->|HTTP REST| Router[Express Routes]
    Router --> Controller[Task Controller]
    Controller --> Model[Task Model / Memory Store]
    Model -.->|Reads/Writes| FileStore[(tasks.json)]
