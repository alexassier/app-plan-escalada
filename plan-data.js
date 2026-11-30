/*
  PLAN DE ESCALADA · datos editables
  ----------------------------------
  Todo lo que ves en la web sale de este archivo. Cambia los números,
  nombres o ejercicios y recarga la página.

  - inicio: lunes de la semana 1 (AAAA-MM-DD).
  - tests: "antes" y "ahora". mejor: "sube" si un número más alto es mejor,
    "baja" si más bajo es mejor, "letra" para notas A–E (A es la mejor).
  - mesociclos: cada uno tiene 4 semanas; la primera es de descarga.
  - Cada ejercicio: [nombre, tipo, series, reps, rpe, descanso, nota opcional]
*/

window.PLAN = {
  "inicio": "2026-12-07",
  "atleta": {
    "altura": {
      "valor": null,
      "unidad": "cm"
    },
    "peso": {
      "antes": null,
      "ahora": null,
      "unidad": "kg"
    },
    "grado": {
      "boulder": "7A",
      "via": "6c+"
    },
    "fechaAntes": null,
    "fechaAhora": null
  },
  "tests": [
    {
      "grupo": "Movilidad",
      "items": [
        {
          "nombre": "Flexión de hombro",
          "antes": null,
          "ahora": null,
          "mejor": "letra"
        },
        {
          "nombre": "Flexibilidad lateral",
          "antes": null,
          "ahora": null,
          "unidad": "cm",
          "mejor": "sube"
        },
        {
          "nombre": "Flexión de cadera",
          "lados": {
            "izq": [
              null,
              null
            ],
            "dcha": [
              null,
              null
            ]
          },
          "unidad": "cm",
          "mejor": "sube"
        },
        {
          "nombre": "Flexibilidad frontal",
          "antes": null,
          "ahora": null,
          "mejor": "letra"
        },
        {
          "nombre": "Movilidad de tobillo",
          "lados": {
            "izq": [
              null,
              null
            ],
            "dcha": [
              null,
              null
            ]
          },
          "unidad": "cm",
          "mejor": "sube"
        },
        {
          "nombre": "Hombro en rotación",
          "lados": {
            "izq": [
              null,
              null
            ],
            "dcha": [
              null,
              null
            ]
          },
          "mejor": "letra"
        }
      ]
    },
    {
      "grupo": "Fuerza",
      "items": [
        {
          "nombre": "Dominada 1RM (lastre)",
          "antes": null,
          "ahora": null,
          "unidad": "kg",
          "mejor": "sube"
        },
        {
          "nombre": "Suspensión 20 mm 10 s (lastre)",
          "antes": null,
          "ahora": null,
          "unidad": "kg",
          "mejor": "sube"
        },
        {
          "nombre": "Bloqueo a 90°",
          "antes": null,
          "ahora": null,
          "unidad": "s",
          "mejor": "sube"
        },
        {
          "nombre": "Fuerza escapular",
          "antes": null,
          "ahora": null,
          "mejor": "letra"
        },
        {
          "nombre": "Front lever",
          "antes": null,
          "ahora": null,
          "mejor": "letra"
        }
      ]
    },
    {
      "grupo": "Resistencia y core",
      "items": [
        {
          "nombre": "Suspensiones 7/3 al 60 %",
          "antes": null,
          "ahora": null,
          "unidad": "s",
          "mejor": "sube"
        },
        {
          "nombre": "Dominadas máximas",
          "antes": null,
          "ahora": null,
          "unidad": "reps",
          "mejor": "sube"
        },
        {
          "nombre": "Plancha frontal",
          "antes": null,
          "ahora": null,
          "unidad": "s",
          "mejor": "sube"
        },
        {
          "nombre": "Plancha lateral",
          "lados": {
            "izq": [
              null,
              null
            ],
            "dcha": [
              null,
              null
            ]
          },
          "unidad": "s",
          "mejor": "sube"
        },
        {
          "nombre": "Hollow body",
          "antes": null,
          "ahora": null,
          "unidad": "s",
          "mejor": "sube"
        },
        {
          "nombre": "Flexiones en 60 s",
          "antes": null,
          "ahora": null,
          "unidad": "reps",
          "mejor": "sube"
        }
      ]
    }
  ],
  "tipos": {
    "mov": {
      "nombre": "Movilidad",
      "color": "var(--t-mov)"
    },
    "tec": {
      "nombre": "Técnica",
      "color": "var(--t-tec)"
    },
    "dedos": {
      "nombre": "Fuerza de dedos",
      "color": "var(--t-dedos)"
    },
    "trac": {
      "nombre": "Tracción",
      "color": "var(--t-trac)"
    },
    "gym": {
      "nombre": "Fuerza general",
      "color": "var(--t-gym)"
    },
    "core": {
      "nombre": "Core",
      "color": "var(--t-core)"
    },
    "res": {
      "nombre": "Resistencia",
      "color": "var(--t-res)"
    },
    "prev": {
      "nombre": "Prevención",
      "color": "var(--t-prev)"
    },
    "flex": {
      "nombre": "Flexibilidad",
      "color": "var(--t-flex)"
    },
    "roca": {
      "nombre": "Escalada libre",
      "color": "var(--t-roca)"
    }
  },
  "mesociclos": [
    {
      "nombre": "Transición y técnica",
      "objetivo": "Semana 1 (7–13 dic): haz todos los tests de la web, que de ellos salen los lastres del año. Después, escalar mucho y fácil, pies precisos y perder el miedo a caer. Hito: 6c a vista y primer 7a trabajado.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos y bloque",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones 20 mm",
              "dedos",
              5,
              "10 s",
              7,
              "2 min",
              "Sin lastre; si es muy fácil, añade poco peso hasta RPE 7"
            ],
            [
              "Bloque técnico en Kilter",
              "tec",
              1,
              "40 min",
              7,
              null,
              "Kilter normal. 6B–6C de estilos variados, cada bloque en 1–2 pegues"
            ],
            [
              "Hollow body",
              "core",
              3,
              "30 s",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Mié · Volumen en muro",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Pirámide de bloques a vista",
              "res",
              8,
              "1 bloque",
              7,
              "2 min",
              "Kilter normal: 2 de 6A, 2 de 6A+, 2 de 6B, 2 de 6B+. Lee cada bloque antes de tocarlo"
            ],
            [
              "Escalada continua (ARCO)",
              "res",
              2,
              "15 min",
              5,
              "8 min",
              "Muro de resina 30°, sin bombearte"
            ]
          ]
        },
        {
          "titulo": "Jue · Técnica en desplome (o roca)",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Pies silenciosos en muro 30°",
              "tec",
              4,
              "1 bloque",
              6,
              "2 min",
              "Si suena el pie, repites"
            ],
            [
              "Lectura de bloques",
              "tec",
              6,
              "1 bloque",
              7,
              "3 min",
              "Kilter normal o grande. Mira 1 min, memoriza los pasos y escálalo a vista"
            ],
            [
              "Front lever tuck",
              "core",
              4,
              "10 s",
              7,
              "2 min"
            ],
            [
              "Si vas a roca",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Cambia este día por roca: volumen de 6b–6c"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Volumen en roca",
              "roca",
              1,
              "6–8 vías",
              7,
              null,
              "6a–6c a vista; 1 vía de 7a para trabajar movimientos"
            ],
            [
              "Caídas controladas",
              "roca",
              1,
              "6 caídas",
              6,
              null,
              "En una vía desplomada y limpia: de cerca del seguro a más lejos"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Base aeróbica",
      "objetivo": "Más metros por semana y antebrazos que recuperan rápido. Hito: encadenar tu primer 7a.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos y bloque",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones 20 mm lastradas",
              "dedos",
              5,
              "10 s",
              7,
              "2 min",
              "Lastre que te deje 10 s a RPE 7 (≈75 % del máximo de tu test)"
            ],
            [
              "Boulder a proyecto en Kilter",
              "tec",
              1,
              "45 min",
              8,
              null,
              "Homewall: 3 bloques de 6C+–7A, 3 min entre pegues"
            ],
            [
              "Elevación de piernas en barra",
              "core",
              3,
              "10",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia aeróbica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "ARCO en muro de resina",
              "res",
              3,
              "15 min",
              5,
              "5 min",
              "Bombeo suave, nunca fuerte"
            ],
            [
              "Circuitos a vista",
              "res",
              4,
              "20–25 movs",
              7,
              "5 min",
              "Enlaza 3–4 bloques fáciles sin bajar, en la Kilter grande"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca o técnica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Roca entre semana",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Volumen 6b–6c+ y pegues al 7a"
            ],
            [
              "Si no vas a roca: bloques de técnica",
              "tec",
              1,
              "45 min",
              7,
              null,
              "Placa, desplome y regletas"
            ],
            [
              "Front lever tuck",
              "core",
              4,
              "12 s",
              7,
              "2 min"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ],
            [
              "Remo con barra",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Proyecto de 7a",
              "roca",
              1,
              "3–4 pegues",
              9,
              "30 min",
              "Trabaja por secciones, luego pegues desde el suelo"
            ],
            [
              "Volumen",
              "roca",
              1,
              "3–4 vías",
              6,
              null,
              "6b–6c para acabar el día"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Fuerza de dedos",
      "objetivo": "Subir el lastre en suspensiones y apretar bloques duros. Hito: subir un 10 % el lastre del test de diciembre y bloques de 7A+.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos máximos",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              6,
              "10 s",
              9,
              "3 min",
              "Medio arqueo, ≈90 % del lastre máximo de tu test"
            ],
            [
              "Boulder al límite en Kilter Homewall",
              "trac",
              1,
              "45 min",
              9,
              null,
              "7A–7A+, 4 min entre pegues. Homewall: máx. 1–2 sesiones duras por semana"
            ],
            [
              "Dragon flag negativo",
              "core",
              3,
              "5",
              8,
              "90 s"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia en muro",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Doble circuito",
              "res",
              3,
              "2 × 25 movs",
              8,
              "8 min",
              "Circuito, 30 s colgado de buenas presas y otra vez; muro japonés 40°"
            ],
            [
              "ARCO",
              "res",
              1,
              "20 min",
              5
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca o bloque técnico",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Roca entre semana",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Pegues al proyecto de 7a+"
            ],
            [
              "Si no vas a roca: muro simétrico 30°",
              "tec",
              1,
              "40 min",
              8,
              null,
              "Problemas de pies y bloqueos"
            ],
            [
              "Front lever una pierna",
              "core",
              4,
              "8 s",
              8,
              "2 min"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ],
            [
              "Dominadas lastradas",
              "trac",
              4,
              "4",
              8,
              "3 min",
              "≈85 % de tu dominada máxima del test"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Proyecto de 7a+",
              "roca",
              1,
              "4 pegues",
              9,
              "30 min"
            ],
            [
              "Volumen",
              "roca",
              1,
              "3 vías",
              6,
              null,
              "6c a vista"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Fuerza-resistencia",
      "objetivo": "Aguantar muchos movimientos duros seguidos. Hito: 7a+ encadenado y 7a a vista.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos y 4×4",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones 20 mm lastradas",
              "dedos",
              4,
              "10 s",
              8,
              "3 min",
              "Mantén el lastre del mes pasado"
            ],
            [
              "4×4 en Kilter",
              "res",
              4,
              "4 bloques",
              8,
              "4 min",
              "Kilter normal o grande. Bloques de 6B+–6C, sin descanso dentro de la serie"
            ]
          ]
        },
        {
          "titulo": "Mié · Intervalos en muro",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Intervalos en muro japonés 40°",
              "res",
              6,
              "1 min on / 1 min off",
              8,
              "—",
              "Bloque de 6 series, repetir 2 veces con 8 min"
            ],
            [
              "Circuito largo al límite",
              "res",
              3,
              "30–35 movs",
              9,
              "10 min",
              "Kilter grande o muro de resina 30°"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca o circuitos",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Roca entre semana",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Proyecto 7a+ o 7b"
            ],
            [
              "Si no vas a roca: circuito de 30 movimientos",
              "res",
              4,
              "1 circuito",
              8,
              "5 min",
              "Kilter grande o muro de resina 30°"
            ],
            [
              "Toes to bar",
              "core",
              3,
              "8",
              8,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ],
            [
              "Dominadas en 3 posiciones",
              "trac",
              4,
              "3 × 3",
              8,
              "3 min",
              "Abierta, neutra, cerrada"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Proyecto de 7a+ / 7b",
              "roca",
              1,
              "4 pegues",
              9,
              "30 min"
            ],
            [
              "Una vía a vista de 7a",
              "roca",
              1,
              "1 intento",
              9,
              null,
              "Lee la vía 5 min antes"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Rendimiento primavera I",
      "objetivo": "Convertir la fuerza en encadenes. Hito: 7b encadenado.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos de mantenimiento",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              4,
              "10 s",
              8,
              "3 min",
              "Mantener, no subir"
            ],
            [
              "Boulder al límite",
              "trac",
              1,
              "30 min",
              9,
              null,
              "Homewall o la tabla que se parezca a tu proyecto. Calidad, no cantidad"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia específica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Simular el proyecto",
              "res",
              3,
              "1 circuito",
              9,
              "10 min",
              "Mismo nº de movimientos y estilo que tu proyecto"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca",
          "ejercicios": [
            [
              "Pegues al proyecto",
              "roca",
              1,
              "3 pegues",
              9,
              "40 min",
              "7b; si cae, elige el siguiente"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio corto y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              2,
              "8 por pierna",
              7,
              "90 s"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Llega fresco al domingo"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Calentar bien en roca",
              "roca",
              1,
              "3 vías",
              5,
              null,
              "Subiendo de grado"
            ],
            [
              "Pegues al proyecto",
              "roca",
              1,
              "3–4 pegues",
              10,
              "40 min",
              "7b; si cae, elige el siguiente"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Rendimiento primavera II",
      "objetivo": "Último empujón de primavera. Hito: 7b+ y un 7b a vista o al 2º pegue.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos de mantenimiento",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              4,
              "10 s",
              8,
              "3 min",
              "Mantener, no subir"
            ],
            [
              "Boulder al límite",
              "trac",
              1,
              "30 min",
              9,
              null,
              "Homewall o la tabla que se parezca a tu proyecto. Calidad, no cantidad"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia específica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Simular el proyecto",
              "res",
              3,
              "1 circuito",
              9,
              "10 min",
              "Mismo nº de movimientos y estilo que tu proyecto"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca",
          "ejercicios": [
            [
              "Pegues al proyecto",
              "roca",
              1,
              "3 pegues",
              9,
              "40 min",
              "7b+; en Montanejos si puede ser, para conocer la roca"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio corto y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              2,
              "8 por pierna",
              7,
              "90 s"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Llega fresco al domingo"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Calentar bien en roca",
              "roca",
              1,
              "3 vías",
              5,
              null,
              "Subiendo de grado"
            ],
            [
              "Pegues al proyecto",
              "roca",
              1,
              "3–4 pegues",
              10,
              "40 min",
              "7b+; en Montanejos si puede ser, para conocer la roca"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Recarga y tests",
      "objetivo": "Bajar intensidad, curar pieles y medir. En la semana 1 (descarga) repite los tests de la web.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Bloque variado",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Bloques de estilos que odias",
              "tec",
              1,
              "45 min",
              7,
              null,
              "Placa, romos, talones"
            ],
            [
              "Hollow body",
              "core",
              3,
              "40 s",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Mié · Volumen en muro",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Circuitos a vista",
              "res",
              4,
              "25 movs",
              7,
              "5 min",
              "Kilter grande. Que te los marque un compañero"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca o técnica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Roca entre semana",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Por la mañana temprano, que ya hace calor"
            ],
            [
              "Si no vas a roca: bloques de técnica",
              "tec",
              1,
              "45 min",
              7
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ],
            [
              "Peso muerto",
              "gym",
              3,
              "5",
              7,
              "3 min"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Volumen y vista",
              "roca",
              1,
              "6 vías",
              7,
              null,
              "Zona de sombra; 6c–7a"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Fuerza máxima II",
      "objetivo": "Segundo bloque de fuerza, más alto que en febrero. Hito: superar el lastre del test de mayo y bloques de 7B.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos máximos",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 15 mm",
              "dedos",
              6,
              "7 s",
              9,
              "3 min"
            ],
            [
              "Boulder al límite en Kilter Homewall",
              "trac",
              1,
              "45 min",
              9,
              null,
              "7A+–7B. Homewall: máx. 1–2 sesiones duras por semana"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia de mantenimiento",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Doble circuito",
              "res",
              2,
              "2 × 25 movs",
              8,
              "8 min",
              "Muro japonés 40°"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Bloque explosivo",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Lances y dinámicos",
              "tec",
              5,
              "3 intentos",
              8,
              "3 min",
              "Kilter normal o grande"
            ],
            [
              "Dominada a un brazo asistida",
              "trac",
              4,
              "3 por brazo",
              9,
              "3 min"
            ],
            [
              "Front lever una pierna",
              "core",
              4,
              "10 s",
              8,
              "2 min"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ],
            [
              "Dominadas lastradas",
              "trac",
              5,
              "3",
              9,
              "3 min",
              "≈90 % de tu dominada máxima del test de mayo"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Bloque o deportiva en sombra",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Pegues cortos y duros; madruga"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Potencia",
      "objetivo": "Movimientos explosivos para los pasos clave del 8a. Hito: 7B en bloque.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Potencia y dedos",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Movimientos potentes en Kilter",
              "dedos",
              5,
              "3 intentos",
              9,
              "3 min",
              "Kilter normal o grande. Pasos dinámicos con pies; sin campus"
            ],
            [
              "Suspensiones máximas 15 mm",
              "dedos",
              4,
              "7 s",
              9,
              "3 min"
            ],
            [
              "Boulder al límite",
              "trac",
              1,
              "30 min",
              9,
              null,
              "Homewall"
            ]
          ]
        },
        {
          "titulo": "Mié · Fuerza-resistencia",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "4×4 en Kilter",
              "res",
              4,
              "4 bloques",
              8,
              "4 min",
              "Kilter normal o grande. 6C–6C+"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Bloque al límite",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Proyecto de bloque",
              "trac",
              1,
              "45 min",
              10,
              null,
              "Homewall para regletas o muro japonés para desplome"
            ],
            [
              "Dragon flag",
              "core",
              3,
              "5",
              8,
              "90 s"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ],
            [
              "Saltos al cajón bajos",
              "gym",
              3,
              "5",
              7,
              "90 s",
              "Aterriza suave, cuida la rodilla"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Roca en sombra",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Si hace mucho calor, cámbialo por sesión de vías en el roco"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Resistencia de base II",
      "objetivo": "Volver a llenar el depósito aeróbico antes del otoño. Hito: 30 min de ARCO sin bombearte.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos y bloque",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones 20 mm lastradas",
              "dedos",
              4,
              "10 s",
              8,
              "3 min",
              "Mantener lastre"
            ],
            [
              "Boulder a proyecto",
              "tec",
              1,
              "30 min",
              8,
              null,
              "Kilter normal"
            ]
          ]
        },
        {
          "titulo": "Mié · ARCO y circuitos",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "ARCO en muro japonés 40°",
              "res",
              2,
              "20 min",
              5,
              "8 min",
              "Presas buenas, movimiento continuo"
            ],
            [
              "Circuitos de 30 movimientos",
              "res",
              3,
              "30 movs",
              8,
              "5 min",
              "Kilter grande"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca o intervalos",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Roca entre semana",
              "roca",
              1,
              "Libre",
              null,
              null,
              "Volumen en 7a–7b"
            ],
            [
              "Si no vas a roca: intervalos en muro japonés",
              "res",
              6,
              "1 min on / 1 min off",
              8,
              "—"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Sentadilla búlgara",
              "gym",
              3,
              "8 por pierna",
              7,
              "90 s",
              "Rodilla estable, sin dolor"
            ],
            [
              "Peso muerto rumano",
              "gym",
              3,
              "8",
              7,
              "2 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Press banca o flexiones en anillas",
              "gym",
              3,
              "10",
              7,
              "90 s",
              "Antagonista"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca",
          "ejercicios": [
            [
              "Volumen alto",
              "roca",
              1,
              "8 vías",
              7,
              null,
              "6c–7b; cuantos más metros, mejor"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Resistencia Cova Negra",
      "objetivo": "Entrenar el estilo del 8a: desplome largo y continuo. Elige ya la vía y trabájala por secciones. Hito: 7c encadenado. Semana 1: tests.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos y potencia",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              4,
              "10 s",
              9,
              "3 min"
            ],
            [
              "Bloques del paso clave",
              "trac",
              1,
              "30 min",
              9,
              null,
              "Copia los pasos duros del 8a en la Kilter que más se parezca: grande si son pasos largos, Homewall si son regletas"
            ]
          ]
        },
        {
          "titulo": "Mié · Circuitos largos en desplome",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Circuito de 40–60 movimientos",
              "res",
              4,
              "1 circuito",
              9,
              "8 min",
              "Muro japonés 40° o Kilter grande; mismo largo que el 8a"
            ],
            [
              "Recuperar colgado de buenas presas",
              "res",
              3,
              "Sacudir 1 min",
              7,
              "2 min",
              "Practica los reposos"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca: Montanejos",
          "ejercicios": [
            [
              "Proyecto de 7c",
              "roca",
              1,
              "3 pegues",
              9,
              "40 min"
            ],
            [
              "Secciones del 8a",
              "roca",
              1,
              "Libre",
              9,
              null,
              "Chapa la vía y trabaja secuencias y reposos"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        },
        {
          "titulo": "Vie · Gimnasio corto y prevención",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Dominadas lastradas",
              "trac",
              3,
              "4",
              8,
              "3 min"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Dormir bien y comer bien también es entrenar"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca: Montanejos",
          "ejercicios": [
            [
              "Proyecto de 7c / 7c+",
              "roca",
              1,
              "4 pegues",
              10,
              "40 min"
            ],
            [
              "Secciones del 8a",
              "roca",
              1,
              "Libre",
              9,
              null,
              "Une tramos: de reposo a reposo"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Rendimiento otoño I",
      "objetivo": "Encadenar el 7c+ y llegar a hacer el 8a con un solo descuelgue. Hito: 7c+.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos de mantenimiento",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              3,
              "10 s",
              8,
              "3 min",
              "Mantener, sin fatiga"
            ],
            [
              "Bloques del paso clave",
              "trac",
              1,
              "25 min",
              9,
              null,
              "En la Kilter que más se parezca a tu 8a"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia específica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Circuito largo en desplome",
              "res",
              3,
              "1 circuito",
              9,
              "10 min",
              "Imitar la vía"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca: Montanejos",
          "ejercicios": [
            [
              "Pegues al 8a",
              "roca",
              1,
              "2–3 pegues",
              10,
              "45 min",
              "Pegues desde el suelo; si caes, sigue trabajando lo que falta"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        },
        {
          "titulo": "Vie · Prevención y descanso activo",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Llega fresco al domingo"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca: Montanejos",
          "ejercicios": [
            [
              "Calentar bien",
              "roca",
              1,
              "3 vías",
              5
            ],
            [
              "Pegues al 8a",
              "roca",
              1,
              "3 pegues",
              10,
              "45 min",
              "Pegues desde el suelo; si caes, sigue trabajando lo que falta"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Rendimiento otoño II",
      "objetivo": "Ventana principal para encadenar el 8a en Cova Negra.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos de mantenimiento",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              3,
              "10 s",
              8,
              "3 min",
              "Mantener, sin fatiga"
            ],
            [
              "Bloques del paso clave",
              "trac",
              1,
              "25 min",
              9,
              null,
              "En la Kilter que más se parezca a tu 8a"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia específica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Circuito largo en desplome",
              "res",
              3,
              "1 circuito",
              9,
              "10 min",
              "Imitar la vía"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca: Montanejos",
          "ejercicios": [
            [
              "Pegues al 8a",
              "roca",
              1,
              "2–3 pegues",
              10,
              "45 min",
              "Ir a por el encadene. Si no sale, apunta en qué paso caes"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        },
        {
          "titulo": "Vie · Prevención y descanso activo",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Llega fresco al domingo"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca: Montanejos",
          "ejercicios": [
            [
              "Calentar bien",
              "roca",
              1,
              "3 vías",
              5
            ],
            [
              "Pegues al 8a",
              "roca",
              1,
              "3 pegues",
              10,
              "45 min",
              "Ir a por el encadene. Si no sale, apunta en qué paso caes"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    },
    {
      "nombre": "Últimos pegues y transición",
      "objetivo": "Últimas oportunidades en el 8a. En la semana 4, descanso y repaso del año.",
      "dias": [
        {
          "titulo": "Lun · Descanso",
          "ejercicios": [
            [
              "Descanso o movilidad suave",
              "mov",
              1,
              "Libre",
              null,
              null,
              "Recuperar del domingo en roca"
            ]
          ]
        },
        {
          "titulo": "Mar · Dedos de mantenimiento",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento progresivo",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Suspensiones suaves y bloques fáciles subiendo de grado"
            ],
            [
              "Suspensiones máximas 20 mm",
              "dedos",
              3,
              "10 s",
              8,
              "3 min",
              "Mantener, sin fatiga"
            ],
            [
              "Bloques del paso clave",
              "trac",
              1,
              "25 min",
              9,
              null,
              "En la Kilter que más se parezca a tu 8a"
            ]
          ]
        },
        {
          "titulo": "Mié · Resistencia específica",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Calentamiento en muro",
              "tec",
              1,
              "20 min",
              5,
              null,
              "Travesías y bloques fáciles subiendo de grado"
            ],
            [
              "Circuito largo en desplome",
              "res",
              3,
              "1 circuito",
              9,
              "10 min",
              "Imitar la vía"
            ],
            [
              "Frog pose",
              "flex",
              2,
              "60 s",
              null,
              "15 s",
              "Cadera abierta para pegarte a la pared en desplome"
            ],
            [
              "Couch stretch",
              "flex",
              2,
              "60 s",
              null,
              "15 s"
            ]
          ]
        },
        {
          "titulo": "Jue · Roca: Montanejos",
          "ejercicios": [
            [
              "Pegues al 8a",
              "roca",
              1,
              "2–3 pegues",
              10,
              "45 min",
              "Últimos pegues antes de las fiestas"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        },
        {
          "titulo": "Vie · Prevención y descanso activo",
          "ejercicios": [
            [
              "Rutina de movilidad",
              "mov",
              1,
              "10 min",
              null,
              null,
              "Hombros, muñecas y cadera"
            ],
            [
              "Step-down excéntrico",
              "prev",
              3,
              "10 por pierna",
              7,
              "60 s",
              "Rodilla operada: lento y alineada con el pie"
            ],
            [
              "Nordic curl asistido",
              "prev",
              3,
              "6",
              7,
              "90 s",
              "Isquios, protegen el cruzado"
            ],
            [
              "Extensores de muñeca con goma",
              "prev",
              3,
              "15",
              6,
              "45 s"
            ],
            [
              "Rotación externa de hombro",
              "prev",
              3,
              "12",
              6,
              "45 s"
            ],
            [
              "Face pull",
              "prev",
              3,
              "15",
              7,
              "60 s"
            ]
          ]
        },
        {
          "titulo": "Sáb · Descanso",
          "ejercicios": [
            [
              "Descanso total",
              "flex",
              1,
              "Libre",
              null,
              null,
              "Llega fresco al domingo"
            ]
          ]
        },
        {
          "titulo": "Dom · Roca: Montanejos",
          "ejercicios": [
            [
              "Calentar bien",
              "roca",
              1,
              "3 vías",
              5
            ],
            [
              "Pegues al 8a",
              "roca",
              1,
              "3 pegues",
              10,
              "45 min",
              "Últimos pegues antes de las fiestas"
            ],
            [
              "Anotar la jornada",
              "tec",
              1,
              "5 min",
              null,
              null,
              "Qué vías, qué pegues y qué te ha hecho caer"
            ]
          ]
        }
      ]
    }
  ]
};
