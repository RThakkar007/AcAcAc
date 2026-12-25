# ER Diagram

```mermaid
eerDiagram
  USER ||--o{ BOOKING : places
  USER ||--o{ ADDRESS : has
  USER ||--o{ PAYMENT : makes
  USER ||--o{ NOTIFICATION : receives
  SERVICE ||--o{ SUBSERVICE : contains
  SERVICE ||--o{ BOOKING : offers
  SUBSERVICE ||--o{ BOOKING : selected_for
  ADDRESS ||--o{ BOOKING : used_for
  BOOKING ||--o{ REVIEW : has
  BOOKING ||--o{ PAYMENT : settles
```
