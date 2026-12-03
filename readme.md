``` mermaid

flowchart TD
    A((Mulai)) --> B[/"nilai = [80, 92, 65, 88, 75]"/]
    B --> C["max = nilai[0], min = nilai[0], total = 0, i = 0"]
    C --> D{"i < nilai.length?"}
    D -- "Ya" --> E["total += nilai[i]"]
    E --> F{"nilai[i] > max?"}
    F -- "Ya" --> G["max = nilai[i]"]
    F -- "Tidak" --> H{"nilai[i] < min?"}
    G --> H
    H -- "Ya" --> I["min = nilai[i]"]
    H -- "Tidak" --> J["i++"]
    I --> J
    J --> D
    D -- "Tidak" --> K["average = total / nilai.length"]
    K --> L[/max, min, average/]
    L --> M(((Selesai)))

    ```