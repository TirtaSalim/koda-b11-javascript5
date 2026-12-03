## SEGITIGA
```mermaid

flowchart TD
    A((Mulai)) --> B[/"segitiga = 5"/]
    B --> C["i = 1"]
    C --> D{"i <= tinggi?"}
    D -- "Ya" --> E["pola = '' , j = 1"]
    E --> F{"j <= tinggi - i?"}
    F -- "Ya" --> G["pola += ' '"]
    G --> H["j++"]
    H --> F
    F -- "Tidak" --> I["bintang = 1"]
    I --> J{"bintang <= i?"}
    J -- "Ya" --> K["pola += '* '"]
    K --> L["bintang++"]
    L --> J
    J -- "Tidak" --> M["pola"]
    M --> N["i++"]
    N --> D
    D -- "Tidak" --> O(((Selesai)))

```

## PERSEGI
```mermaid

flowchart TD
    A((Mulai)) --> B["i = 0"]
    B --> C{"i < 5?"}
    C -- "Ya" --> D["persegi = '' , j = 0"]
    D --> E{"j < 5?"}
    E -- "Ya" --> F{"i === 0 atau i === 4 atau j === 0 atau j === 4?"}
    F -- "Ya" --> G["persegi += '* '"]
    F -- "Tidak" --> H["persegi += '  '"]
    G --> I["j++"]
    H --> I
    I --> E
    E -- "Tidak" --> J[/persegi/]
    J --> K["i++"]
    K --> C
    C -- "Tidak" --> L(((Selesai)))

```

## CHECKBOX
``` mermaid 

    flowchart TD
    A((Mulai)) --> B["sisi = 5, i = 0"]
    B --> C{"i < sisi?"}
    C -- "Ya" --> D["checkbox = '' , j = 0"]
    D --> E{"j < sisi?"}
    E -- "Ya" --> F{"pinggir atau i === j atau i + j === sisi - 1?"}
    F -- "Ya" --> G["checkbox += '* '"]
    F -- "Tidak" --> H["checkbox += '  '"]
    G --> I["j++"]
    H --> I
    I --> E
    E -- "Tidak" --> J["checkbox"]
    J --> K["i++"]
    K --> C
    C -- "Tidak" --> L(((Selesai)))

```

## SEGITIGA TERBALIK

```mermaid

flowchart TD
    A((Mulai)) --> B[/"siku = 5"/]
    B --> C["i = 0"]
    C --> D{"i < siku?"}
    D -- "Ya" --> E["pola = '' , j = 0"]
    E --> F{"j < siku - i?"}
    F -- "Ya" --> G["pola += '* '"]
    G --> H["j++"]
    H --> F
    F -- "Tidak" --> I["pola"]
    I --> J["i++"]
    J --> D
    D -- "Tidak" --> K(((Selesai)))

```