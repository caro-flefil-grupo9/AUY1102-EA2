# Examen Final Transversal (EFT) — AUY1102
## Ciclo de Vida del Software I — CI/CD, Calidad, Seguridad y Despliegue Controlado

---

## 1. Portada e Integrantes

| Campo | Detalle |
| :--- | :--- |
| **Institución** | Duoc UC |
| **Asignatura** | Ciclo de Vida del Software I (`AUY1102`) |
| **Evaluación** | Examen Final Transversal (40% de la nota final: 35% encargo + 65% presentación y dominio) |
| **Fecha de presentación** | Jueves 10 de diciembre de 2026 |
| **Fecha de entrega oficial** | Sábado 12 de diciembre de 2026 |
| **Integrantes** | **Javier Caro** (`warawara-wiwi` — ~80% implementación técnica base) y **Francisco Flefil** (`frflefil` — ~20% feature TDD, hotfix, release y aprobaciones finales) |
| **Organización GitHub** | [caro-flefil-grupo9](https://github.com/caro-flefil-grupo9) |
| **Repositorio oficial (público)** | [caro-flefil-grupo9/AUY1102-EA2](https://github.com/caro-flefil-grupo9/AUY1102-EA2) |
| **Repositorio base docente (upstream)** | [Fundacion-Instituto-Profesional-Duoc-UC/AUY1102-Pipeline](https://github.com/Fundacion-Instituto-Profesional-Duoc-UC/AUY1102-Pipeline) |
| **Registro de imágenes Docker Hub** | [fflefil/auy1102-pipeline](https://hub.docker.com/r/fflefil/auy1102-pipeline/tags) |
| **Proyecto SonarQube Cloud** | [caro-flefil-grupo9_AUY1102-EA2](https://sonarcloud.io/project/overview?id=caro-flefil-grupo9_AUY1102-EA2) |

> **Estado actual del documento:** Etapa 1 completada por **Javier Caro** (`warawara-wiwi`) en la rama [`feature/eft-javier-ci-cd`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/tree/feature/eft-javier-ci-cd) mediante [Pull Request #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) hacia `develop`. Las actividades reservadas a **Francisco Flefil** (`frflefil`) permanecen explícitamente identificadas como pendientes para la segunda intervención.

---

## Índice Navegable

1. [Portada e Integrantes](#1-portada-e-integrantes)
2. [Objetivo del Examen y Antecedentes (EA2 y EA3)](#2-objetivo-del-examen-y-antecedentes-ea2-y-ea3)
3. [Ciclo de Vida del Software, Automatización y Colaboración](#3-ciclo-de-vida-del-software-automatización-y-colaboración)
4. [Estrategia de Branching y Protección de Ramas](#4-estrategia-de-branching-y-protección-de-ramas)
5. [Semantic Versioning](#5-semantic-versioning)
6. [Arquitectura del Pipeline CI/CD y Workflows Reutilizables](#6-arquitectura-del-pipeline-cicd-y-workflows-reutilizables)
7. [Dockerización, Compilación y Gestión de Artefactos](#7-dockerización-compilación-y-gestión-de-artefactos)
8. [Pruebas Unitarias, Corrección de Flaky Tests y Coverage Gate (80%)](#8-pruebas-unitarias-corrección-de-flaky-tests-y-coverage-gate-80)
9. [Pruebas de Integración, Aceptación en Contenedor y Estrés Local](#9-pruebas-de-integración-aceptación-en-contenedor-y-estrés-local)
10. [Análisis de Calidad (SonarQube Cloud)](#10-análisis-de-calidad-sonarqube-cloud)
11. [Análisis de Seguridad, GitHub Advanced Security y Repository Secrets](#11-análisis-de-seguridad-github-advanced-security-y-repository-secrets)
12. [GitHub Environments, Approval Gate y Producción Simulada](#12-github-environments-approval-gate-y-producción-simulada)
13. [Registro Centralizado de Errores, Diagnósticos y Correcciones](#13-registro-centralizado-de-errores-diagnósticos-y-correcciones)
14. [Métricas DORA](#14-métricas-dora)
15. [Contribuciones por Integrante](#15-contribuciones-por-integrante)
16. [Matriz de Cumplimiento de la Pauta Oficial](#16-matriz-de-cumplimiento-de-la-pauta-oficial)
17. [Accesos Directos para la Presentación](#17-accesos-directos-para-la-presentación)

---

## 2. Objetivo del Examen y Antecedentes (EA2 y EA3)

El Examen Final Transversal demuestra de extremo a extremo la aplicación práctica del **Ciclo de Vida del Software (SDLC)** sobre la librería TypeScript de *Value Objects* (`EnumValueObject`, `NumberValueObject`, `StringValueObject`, `DateValueObject`) y utilidades de seguridad del repositorio oficial del semestre.

En lugar de construir una aplicación comercial artificial o infraestructura externa innecesaria, el proyecto demuestra con herramientas reales de GitHub y Docker cómo se versiona el código, se automatizan validaciones, se detectan y corrigen fallos reales, se garantiza calidad y seguridad, y se controla el despliegue mediante aprobaciones independientes.

### Preservación de Evaluaciones Anteriores

- **EA2 (Evaluación Parcial 2):** intacta en la rama [`master`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/tree/master) (commit [`ff769832`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/ff76983252f93dd1d7deeb29f11d87464d2cd007)), documento [`EVALUACION_EA2.md`](EVALUACION_EA2.md) y evidencias en `evidencias/` y `evidencias-javier/`.
- **EA3 (Evaluación Parcial 3):** preservada con la etiqueta histórica [`ea3-final`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/ea3-final) apuntando a `main` en [`3c9f9273`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/3c9f9273f1375733534bd6ba5fa277371069b54e) (`develop` en [`ee93cf6b`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/ee93cf6b7e4943392871378cb562f1e949ed7010)), documento [`EVALUACION_EA3.md`](EVALUACION_EA3.md), evidencias en `evidencias-ea3-javier/` y ejecución completa de referencia [Run #45898282462](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/45898282462).

---

## 3. Ciclo de Vida del Software, Automatización y Colaboración

| Etapa SDLC | Práctica / Herramienta aplicada en el repositorio | Estado |
| :--- | :--- | :--- |
| **Planificación y diseño** | Modelo de ramas GitFlow adaptado, distribución 80/20 de responsabilidades, definición de umbrales (Coverage Gate 80%, criterios AC-01..AC-07). | Implementado |
| **Desarrollo y versionamiento** | Ramas `feature/*`, commits descriptivos en formato *Conventional Commits*, identidad individual (`warawara-wiwi` / `frflefil`). | Implementado |
| **Integración Continua (CI)** | Compilación TypeScript (`tsc`), pruebas unitarias + integración, Coverage Gate (Jest), Docker Build multi-stage, Docker Scout, GHAS (Dependency Review, Gitleaks, CodeQL). | Verificado en PR #11 |
| **Calidad y Seguridad (DevSecOps)** | SonarQube Cloud (Quality Gate), Snyk Code (SAST), Snyk Open Source (SCA), Docker Scout (CVEs críticas), GitHub Secret Protection + Push Protection. | Configurado / Verificado |
| **Entrega Continua (CD)** | Artefactos persistentes (`jest-coverage`, `docker-production-image`, `acceptance-test-report`), publicación controlada a `develop`, entorno `production` con **Approval Gate** humano. | Configurado (pendiente aprobación final en `main`) |
| **Despliegue Simulado y Operación** | Ejecución efímera y verificada del contenedor endurecido (`USER node`, `NODE_ENV=production`) en runner GitHub Actions + publicación de `latest` solo tras aprobación independiente. | Preparado para etapa final |

---

## 4. Estrategia de Branching y Protección de Ramas

### Modelo GitFlow Adaptado al Contexto Académico

Se adopta un **GitFlow adaptado** que conserva la rama `master` como registro histórico inmutable de la EA2 y utiliza `main` como rama estable de producción simulada:

| Tipo de rama | Propósito | Estado actual |
| :--- | :--- | :--- |
| `master` | Conservación histórica intacta de la Evaluación Parcial 2 (`ff769832`). | Intacta |
| `main` | Código estable y origen exclusivo del despliegue simulado en producción. | Protegida |
| `develop` | Rama principal de integración continua y publicación de imagen `develop`. | Protegida |
| `feature/*` | Desarrollo aislado de mejoras o funcionalidades (ej.: `feature/eft-javier-ci-cd`, próxima `feature/eft-francisco-number`). | Activa (PR #11) |
| `hotfix/*` | Corrección urgente sobre `main` que luego se reintegra a `develop` (ej.: próxima `hotfix/1.0.1` para `DateValueObject`). | Reservada a Francisco |
| `release/*` | Consolidación y versionamiento semántico previo a `main` (ej.: próxima `release/1.1.0`). | Reservada a Francisco |

> **Diferencia frente a GitFlow clásico:** en GitFlow tradicional existen solo dos ramas permanentes (`main`/`master` y `develop`). En este proyecto se mantiene `master` congelada por trazabilidad académica de la EA2, mientras `main` y `develop` operan el ciclo activo de EA3 y EFT.

```mermaid
gitGraph
    commit id: "EA2 master (ff76983)" tag: "ea2"
    branch main
    checkout main
    commit id: "EA3 main (3c9f927)" tag: "ea3-final"
    branch develop
    checkout develop
    commit id: "EA3 develop (ee93cf6)"
    branch feature/eft-javier-ci-cd
    checkout feature/eft-javier-ci-cd
    commit id: "4b0c920 ci: triggers"
    commit id: "5f71940 ci: coverage 80%"
    commit id: "aebf53a fix: flaky tests"
    commit id: "6b6f458 test: >=80%"
    commit id: "1774748 test: acceptance"
    commit id: "e33ba54 ci: prod deploy"
    checkout develop
    merge feature/eft-javier-ci-cd id: "PR #11 (pendiente revision Francisco)"
```

![Ramas del repositorio en GitHub](evidencias-eft-javier/01-branching/01-ramas-repositorio.png)

- [Ver ramas en GitHub](https://github.com/caro-flefil-grupo9/AUY1102-EA2/branches)

### Políticas de Protección de Ramas Activas (`Settings → Branches`)

Se configuraron reglas activas y verificadas para **`develop`** y **`main`**, incluyendo la prohibición de omisiones administrativas (`enforce_admins: true`):

| Política | `develop` | `main` |
| :--- | :---: | :---: |
| Require Pull Request before merging | Sí | Sí |
| Required approving reviews (independientes) | 1 | 1 |
| Dismiss stale pull request approvals on new commits | Sí | Sí |
| Require branches to be up to date (`strict`) | Sí | Sí |
| Enforce for administrators (`enforce_admins`) | Sí | Sí |
| Block force pushes / Block branch deletions | Sí / Sí | Sí / Sí |
| Required status checks | 7 checks (`Docker Build`, `Acceptance Testing`, `Docker Scout`, 3 jobs `GHAS`, `CodeQL`) | 9 checks (los 7 de `develop` + `SonarCloud` + `Snyk`) |

> **Prevención de dependencias circulares:** el job `7. Despliegue Simulado en Producción y Publicación Estable` **no** forma parte de los checks obligatorios de PR en `main`, ya que únicamente se ejecuta tras el merge (`push` a `main`).

![Reglas de protección de ramas en GitHub](evidencias-eft-javier/01-branching/02-proteccion-ramas.png)

- [Ver configuración de Branch Protection](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/branches)

---

## 5. Semantic Versioning

Se aplica el estándar **Semantic Versioning 2.0.0 (`MAJOR.MINOR.PATCH`)**:
- **MAJOR:** cambios incompatibles en la API pública.
- **MINOR:** nuevas funcionalidades retrocompatibles (ej.: incorporación de `NumberValueObject.isDifferentThan`).
- **PATCH:** corrección de defectos retrocompatibles (ej.: corrección de validación invertida en `DateValueObject`).

### Estado de Versiones

- **`ea3-final` (etiqueta histórica descriptiva):** creada por Javier sobre [`3c9f9273`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/3c9f9273f1375733534bd6ba5fa277371069b54e) para preservar el cierre de la EA3 sin disparar publicaciones.
- **Versiones semánticas definitivas (`1.0.0` base en `package.json`, futura `1.0.1` PATCH por hotfix y `1.1.0` MINOR por release):** **reservadas exclusivamente a Francisco Flefil** durante la segunda intervención.

---

## 6. Arquitectura del Pipeline CI/CD y Workflows Reutilizables

El pipeline principal evoluciona incrementalmente [`.github/workflows/ci-cd-ep3.yml`](.github/workflows/ci-cd-ep3.yml) sin duplicar workflows ni romper la trazabilidad de EA3, e invoca el workflow reutilizable [`.github/workflows/ghas-security.yml`](.github/workflows/ghas-security.yml) mediante `workflow_call`.

### Inventario de Workflows del Repositorio

| Workflow | Disparadores | Finalidad | Dependencias / Estado |
| :--- | :--- | :--- | :--- |
| [`.github/workflows/ci-cd-ep3.yml`](.github/workflows/ci-cd-ep3.yml) | `push` (`develop`, `main`), `pull_request` (`develop`, `main`), `workflow_dispatch` | Pipeline principal EFT: Docker Build + Tests + Coverage Gate 80%, Acceptance Testing, Docker Scout, SonarCloud, Snyk, GHAS, publicación en `develop` y despliegue simulado en `production`. | Llama a `ghas-security.yml`. Activo. |
| [`.github/workflows/ghas-security.yml`](.github/workflows/ghas-security.yml) | `workflow_call` | Workflow reutilizable de GitHub Advanced Security: Dependency Review (PR), Gitleaks (secretos) y CodeQL SAST (`javascript-typescript`). | Invocado por `ci-cd-ep3.yml`. Activo. |
| [`.github/workflows/codeql.yml`](.github/workflows/codeql.yml) | `push`/`pull_request` a `master`, `schedule` semanal | Workflow histórico heredado de EA2 sobre `master`. | Conservado sin interferir en `develop`/`main`. |
| [`.github/workflows/pull_request.yml`](.github/workflows/pull_request.yml) | `pull_request` a `master` | Workflow histórico de lint y pruebas en `master` (EA2). | Conservado sin redundancia en `develop`/`main`. |
| [`.github/workflows/reusable-workflow.yml`](.github/workflows/reusable-workflow.yml) | `workflow_call` | Plantilla histórica docente de workflow reutilizable. | Conservado como antecedente. |

### Matriz de Disparadores y Comportamiento Efectivo

| Evento | Build + Unit + Coverage 80% | Acceptance Testing | Docker Scout | SonarCloud | Snyk (SAST + SCA) | GHAS (`workflow_call`) | Publicación Docker Hub / Despliegue |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `pull_request` → `develop` | Sí | Sí | Sí* | Omitido | Omitido | Sí (Deps + Secretos + CodeQL) | **No publica** (solo artefactos) |
| `push` → `develop` | Sí | Sí | Sí | Omitido | Omitido | Sí (Secretos + CodeQL) | Publica `develop` y `sha-<commit>` (entorno `development`; nunca `latest`) |
| `pull_request` → `main` | Sí | Sí | Sí* | Sí* | Sí* | Sí (Deps + Secretos + CodeQL) | **No publica `latest`** (solo artefactos) |
| `push` → `main` | Sí | Sí | Sí | Sí | Sí | Sí (Secretos + CodeQL) | **Approval Gate (`production`)** → Despliegue simulado + publica `latest` y `sha-<commit>` |
| `workflow_dispatch` | Sí | Sí | Sí | Solo en `main` | Sí | Sí (Secretos + CodeQL) | **No publica** versiones productivas |

*\*Resguardo de seguridad: los jobs que consumen secretos en `pull_request` validan `github.event.pull_request.head.repo.full_name == github.repository` y nunca usan `pull_request_target`.*

### Diagrama de Flujo y Condiciones de Bloqueo (`needs` e `if`)

```mermaid
flowchart TD
    EV["Evento: PR/Push a develop o main"] --> J1["1. Docker Build + Unit Tests + Coverage Gate >=80%"]
    EV --> J5["5. GHAS Reutilizable (workflow_call): Dependency Review, Gitleaks, CodeQL"]
    EV --> J4["4. Snyk Code + SCA (PR/Push main o manual)"]

    J1 -->|needs| J2["Acceptance Testing (misma imagen Docker)"]
    J1 -->|needs| J3["2. Docker Scout (CVEs criticas)"]
    J1 -->|needs| J6["3. SonarQube Cloud Quality Gate (PR/Push main)"]

    J1 --> GDEV{"¿Push a develop y J1+Acc+Scout+GHAS = success?"}
    J2 --> GDEV
    J3 --> GDEV
    J5 --> GDEV
    GDEV -- "Sí" --> DDEV["6. Publicacion develop / sha (Environment: development)"]
    GDEV -- "No" --> BLK1["Publicacion bloqueada / omitida"]

    J1 --> GPROD{"¿Push a main y TODOS los gates = success?"}
    J2 --> GPROD
    J3 --> GPROD
    J4 --> GPROD
    J5 --> GPROD
    J6 --> GPROD
    GPROD -- "Sí" --> APPR["GitHub Environment: production (Approval Gate independiente)"]
    APPR -- "Aprobado" --> DPROD["7. Check vigencia main + Despliegue Simulado + latest/sha"]
    GPROD -- "No" --> BLK2["Despliegue productivo bloqueado"]
```

### Política de Manejo de Errores (`continue-on-error`)

Ningún control obligatorio (`docker-build-and-test`, `acceptance-testing`, `docker-scout`, `sonarcloud`, `snyk-security`, `github-advanced-security`, `deploy-production`) utiliza `continue-on-error: true`. La condición `if: always()` se utiliza **exclusivamente** en pasos de carga de artefactos/reportes (`jest-coverage`, `acceptance-test-report`, SARIF) para preservar el diagnóstico sin ocultar ni convertir un fallo en éxito.

![Ejecución completa en verde del pipeline EFT](evidencias-eft-javier/02-pipeline/02-run-completo-verde.png)

- [Ver workflow principal `ci-cd-ep3.yml`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/blob/e33ba5446de5ea9d7fb20314e9c9abe973d4c5bf/.github/workflows/ci-cd-ep3.yml)
- [Ver workflow reutilizable `ghas-security.yml`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/blob/e33ba5446de5ea9d7fb20314e9c9abe973d4c5bf/.github/workflows/ghas-security.yml)
- [Ver Run #48181616546 (completo en verde en PR #11)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546)

---

## 7. Dockerización, Compilación y Gestión de Artefactos

Se conserva y valida el [`Dockerfile`](Dockerfile) multi-stage endurecido de EA3:
1. **Etapa `test` (`node:20.20.0-alpine`):** actualiza paquetes (`apk upgrade --no-cache`), instala dependencias reproducibles (`npm ci --ignore-scripts`), compila TypeScript (`RUN npm run build` → `dist/`) y ejecuta las pruebas y cobertura con Jest dentro del contenedor.
2. **Etapa `production` (`node:22-alpine`):** instala solo dependencias de producción (`--omit=dev`), elimina gestores de paquetes (`npm`, `corepack`, `yarn`), copia `dist/` y `tslib` con propietario `node:node`, establece `ENV NODE_ENV=production` y ejecuta bajo usuario sin privilegios **`USER node`**.

### Higiene de Contexto Docker (`.dockerignore`)

En el commit [`ca525ba`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/ca525ba9919f008dce53b7b1771312829a500ccb) se actualizó [`.dockerignore`](.dockerignore) para excluir `evidencias-eft-javier`, `credentials.yml`, `.playwright-mcp` y `trabajo-temporal`, impidiendo que archivos de evidencia o temporales ingresen al contexto de construcción. Ningún secreto se copia o declara mediante `ENV`, `ARG` o `COPY`.

### Gestión de Artefactos

| Artefacto | Generado por | Retención | Propósito |
| :--- | :--- | :---: | :--- |
| `jest-coverage` | `1. Docker Build y Pruebas Unitarias` | 14 días | Reporte `coverage/lcov.info` y tabla HTML; se preserva incluso si falla el Coverage Gate. |
| `docker-production-image` | `1. Docker Build y Pruebas Unitarias` | 5 días | Tarball gzip (~60 MB) de la **misma imagen** consumida por `Acceptance Testing`, `Docker Scout` y despliegue sin reconstruir. |
| `acceptance-test-report` | `Acceptance Testing` | 14 días | Log de criterios AC-01..AC-07 (se preserva ante fallos para diagnóstico). |
| `production-deployment-report` | `7. Despliegue Simulado en Producción` | 14 días | Registro del despliegue simulado aprobado en `main`. |

![Job Docker Build y Pruebas Unitarias en contenedor](evidencias-eft-javier/04-docker/01-docker-build-test-job.png)

![Tags en Docker Hub sin publicación prematura desde PR](evidencias-eft-javier/04-docker/02-dockerhub-tags.png)

- [Ver Job Docker Build y Pruebas en Contenedor (`147885775564`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147885775564)
- [Ver repositorio público en Docker Hub (`fflefil/auy1102-pipeline`)](https://hub.docker.com/r/fflefil/auy1102-pipeline/tags)

---

## 8. Pruebas Unitarias, Corrección de Flaky Tests y Coverage Gate (80%)

### Evolución Medida de Cobertura

El equipo acordó un **Coverage Gate global mínimo de 80%** inclusivo en las 4 métricas (`branches`, `functions`, `lines`, `statements`) en [`jest.config.js`](jest.config.js) (decisión de calidad del grupo, independiente del umbral de 80% en código nuevo de SonarQube Cloud).

| Medición | Suites | Pruebas aprobadas | % Stmts | % Branch | % Funcs | % Lines | Resultado Gate 80% |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Línea base EFT** (inicio) | 12 | 24/24 (100%) | 70,96% | 83,33% | 76,92% | 70,96% | **FALLA** (Stmts, Lines, Funcs < 80%) |
| **Tras remediación Javier** | 15 (14 unit + 1 integ) | 48/48 (100%) | **81,81%** | **87,50%** | **88,37%** | **80,95%** | **APRUEBA** ✅ |

### Demostración Real de Fallo por Cobertura Insuficiente

1. **Activación aislada del umbral:** commit [`5f71940`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/5f71940aace385b2ef5f0defee0c3bd326656ac5) (`ci: establecer umbral global de cobertura del 80%`) modificando únicamente `jest.config.js`.
2. **Fallo auténtico en GitHub Actions:** [Run #48178995017](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017), job fallido [`147876564987`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017/job/147876564987):
   - Error real de Jest: `Jest: "global" coverage threshold for statements (80%) not met: 70.96%`, `lines (80%) not met: 70.96%`, `functions (80%) not met: 76.92%` (`exit code 1`).
   - Efecto de bloqueo: `Docker Scout`, `SonarCloud` y `Publicación` quedaron `skipped`, **no se construyó ni publicó imagen Docker**, y se preservó el artefacto `jest-coverage` (40,3 KB).

![Coverage Gate fallido en GitHub Actions](evidencias-eft-javier/03-cobertura/01-coverage-gate-fallido.png)

![Detalle del error de Jest en contenedor Docker](evidencias-eft-javier/03-cobertura/02-coverage-gate-job-error.png)

### Corrección de Pruebas Inestables (Flaky Tests) y Ampliación de Cobertura

1. **Corrección determinista:** commit [`aebf53a`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/aebf53afce4796a6d1841bce3d73631fb2c965ef) reemplazó usos no acotados de `IntegerMother.random()` y `WordMother.random()` en `NumberValueObject` (`isBiggerThan`, `isSmallerThan`, `equalsTo`) y `StringValueObject` (`differentTo`, `equalsTo`, `toString`) por casos deterministas y límites (`0`, negativos, igualdad exacta, sensibilidad a mayúsculas).
2. **Ampliación legítima de cobertura:** commit [`6b6f458`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/6b6f458f097f7ff43755de1fc814e23fde53d904) cubrió ramas no ejercitadas en `EnumValueObject` (rechazo de valores inválidos → 100%), límites de longitud en `StringValueObject` (5 y 30 caracteres), `src/quality/errores-object.ts` (100%), casos borde en `insecure-1-object` e `insecure-2-object`, y únicamente el método público independiente `DateValueObject.prototype.format()` — **sin modificar la validación defectuosa de `DateValueObject` ni implementar `NumberValueObject.isDifferentThan`**, preservando intacto el alcance de Francisco.
3. **Verificación en verde:** [Run #48179728193](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179728193) aprobó el Coverage Gate dentro de Docker (`Stmts 81,81%`, `Branch 87,50%`, `Funcs 88,37%`, `Lines 80,95%`).

![Coverage Gate aprobado tras ampliar pruebas](evidencias-eft-javier/03-cobertura/03-coverage-gate-aprobado.png)

- [Configuración de `jest.config.js`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/blob/6b6f458f097f7ff43755de1fc814e23fde53d904/jest.config.js)
- [Commit del umbral (fallo intencional real)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/5f71940aace385b2ef5f0defee0c3bd326656ac5) · [Ejecución fallida (`#48178995017`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017) · [Job con error (`147876564987`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017/job/147876564987)
- [Commit corrección determinista (`aebf53a`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/aebf53afce4796a6d1841bce3d73631fb2c965ef) · [Commit ampliación cobertura (`6b6f458`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/6b6f458f097f7ff43755de1fc814e23fde53d904) · [Ejecución exitosa (`#48179728193`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179728193)

---

## 9. Pruebas de Integración, Aceptación en Contenedor y Estrés Local

### Pruebas de Integración
[`test/integration/value-objects-pipeline.integration.test.ts`](test/integration/value-objects-pipeline.integration.test.ts) valida la interacción conjunta de `StringValueObject`, `NumberValueObject`, `EnumValueObject`, `sanitizeUsername`, `safeParseJson`, `buildParameterizedUserQuery` y `renderGreetingPage` en escenarios válidos y de rechazo.

### Pruebas de Aceptación (`Acceptance Testing`)
Siguiendo los principios de **ATDD/BDD** (definición previa de criterios verificables orientados al comportamiento esperado — sin utilizar Cucumber, optando por `node:assert/strict` nativo sin dependencias de desarrollo), se implementó [`test/acceptance/acceptance.cjs`](test/acceptance/acceptance.cjs) y el job obligatorio **`Acceptance Testing`** en GitHub Actions:

| Criterio | Verificación sobre el contenedor de producción |
| :--- | :--- |
| **AC-01** | Existe el artefacto TypeScript compilado `dist/index.js` y carga en Node.js. |
| **AC-02** | La librería exporta `EnumValueObject`, `NumberValueObject`, `StringValueObject` y `DateValueObject`. |
| **AC-03** | Comparaciones numéricas válidas y casos límite en `NumberValueObject`. |
| **AC-04** | Operaciones con cadenas, cadena vacía y longitudes límite (5 y 30) en `StringValueObject`. |
| **AC-05** | Aceptación de valores válidos y rechazo controlado de valores inválidos en `EnumValueObject`. |
| **AC-06** | Neutralización XSS y parametrización SQL en los módulos compilados de `dist/quality/`. |
| **AC-07** | Contrato de contenedor productivo: `NODE_ENV=production` y ejecución sin privilegios root (`uid !== 0`). |

El job monta el script en modo solo lectura (`:ro`) sobre la **misma imagen Docker** descargada desde el artefacto `docker-production-image`, sin reconstruir ni instalar Jest en producción.

![Job Acceptance Testing aprobado en contenedor de producción](evidencias-eft-javier/05-aceptacion/01-acceptance-testing-aprobado.png)

### Prueba Negativa Controlada de Aceptación
Para demostrar explícitamente el bloqueo ante un criterio de aceptación incumplido, se ejecutó una **prueba negativa controlada** (claramente identificada como diagnóstico y no como defecto espontáneo) activando `ACCEPTANCE_DIAGNOSTIC_FAIL=true` en el commit [`3c675ed`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/3c675ed5f57f327adcfd893fab46a0944e44a681):
- **Resultado:** [Run #48180966265](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265) / [Job `147884688215`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265/job/147884688215) falló con `[FAIL] AC-DIAG-NEG`, preservó el reporte `acceptance-test-report` y bloqueó el pipeline.
- **Restauración:** commit [`7f5d246`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/7f5d246299c0271fdc9394c22dd7fb7f1097fbb4) retiró la bandera diagnóstica, recuperando el estado verde 7/7 en [Run #48181616546](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546) ([Job `147886720596`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147886720596)).

![Prueba negativa controlada fallando Acceptance Testing](evidencias-eft-javier/05-aceptacion/02-acceptance-negativa-controlada.png)

### Prueba de Estrés Local Ligera
[`test/stress/library-stress.cjs`](test/stress/library-stress.cjs) (`npm run test:stress`) provee una verificación local ligera y reproducible sobre `dist/` (no equivalente a una prueba de carga distribuida de producción):
- **50.000 operaciones** de instanciación y comparación de *Value Objects* en **21,65 ms** (~2.309.032 ops/s).
- **20.000 operaciones** de sanitización XSS y escape HTML en **81,47 ms** (~245.492 ops/s).
- **Variación de memoria heap:** `+4,08 MB`, **0 errores**.

---

## 10. Análisis de Calidad (SonarQube Cloud)

Se conserva la integración con **SonarQube Cloud** (anteriormente SonarCloud) en [`sonar-project.properties`](sonar-project.properties):
- **Organización y proyecto:** `caro-flefil-grupo9` / `caro-flefil-grupo9_AUY1102-EA2`.
- **Quality Gate verificado vía API oficial:** estado `OK`, exigiendo `new_coverage >= 80%`, `new_reliability_rating = A`, `new_security_rating = A`, `new_maintainability_rating = A`, `new_duplicated_lines_density <= 3%` y `new_security_hotspots_reviewed = 100%`.
- **Diferencia clave:** la condición `new_coverage >= 80%` de SonarQube Cloud evalúa **código nuevo**, mientras que el `coverageThreshold` de Jest evalúa la **cobertura global** del proyecto.
- **Hallazgo de auditoría y mejora aplicada:** la rama `main` en SonarQube Cloud mantenía su último análisis desde el commit `ff769832` (EA2, 12 vulnerabilidades históricas ya remediadas en EA3) porque en EA3 SonarCloud solo corría en `pull_request` hacia `main`. En el EFT se incorporó además la ejecución en `push` a `main` y se actualizaron las exclusiones (`evidencias-ea3-javier/**,evidencias-eft-javier/**`), de modo que al integrarse en `main` el panel principal reflejará el código saneado y la cobertura `lcov.info` actualizada.

![Panel de SonarQube Cloud verificado](evidencias-eft-javier/06-seguridad/03-sonarcloud-proyecto.png)

- [Ver proyecto en SonarQube Cloud](https://sonarcloud.io/project/overview?id=caro-flefil-grupo9_AUY1102-EA2)

---

## 11. Análisis de Seguridad, GitHub Advanced Security y Repository Secrets

### Controles DevSecOps Integrados

| Control | Tipo | Umbral / Comportamiento | Verificación EFT |
| :--- | :--- | :--- | :--- |
| **Docker Scout** | SCA de imagen Docker | `only-severities: critical`, `exit-code: true`, SARIF a GitHub Security | **0 CVEs críticas** en [Job `147886720466`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147886720466) (no afirma ausencia total de severidades menores). |
| **Snyk Code (SAST)** | Análisis estático | `--severity-threshold=high`, SARIF a GitHub Security | Configurado para `PR/push` a `main` y `workflow_dispatch` (verificado en EA3 Run `#45897289432`). |
| **Snyk Open Source (SCA)** | Dependencias producción | `--severity-threshold=critical` sobre `npm ci --omit=dev` | Configurado para `PR/push` a `main` y `workflow_dispatch`. |
| **GHAS Dependency Review** | Dependencias en PR | `fail-on-severity: critical` (`ghas-security.yml`) | Aprobado en PR #11 ([Job `147885776070`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147885776070)). |
| **GHAS CodeQL SAST** | Análisis estático | `javascript-typescript` + regla nativa *High or higher* + check obligatorio `CodeQL` en protección de ramas | **0 alertas abiertas** ([Job `147885776030`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147885776030)). |
| **GHAS Secret Scanning + Push Protection + Gitleaks** | Detección de secretos | Nativos activos en GitHub + Gitleaks v8.21.2 en CI (`--redact`) | **0 alertas abiertas** ([Job `147885776351`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147885776351)). |
| **Dependabot Alerts & Security Updates** | Supply chain | Activos en `Settings → Advanced Security` + `.github/dependabot.yml` | 30 alertas abiertas en dependencias heredadas (`devDependencies` / transitivas, PR #4 abierto por Dependabot); no se ejecutó `npm audit fix --force` para evitar rupturas. |

> **Precisión técnica sobre CodeQL:** una ejecución exitosa del workflow de CodeQL confirma que el análisis completó y subió el SARIF; el bloqueo efectivo de merges ante hallazgos de severidad `High or higher` se garantiza combinando el umbral en `Settings → Advanced Security → Protection rules` con el check obligatorio **`CodeQL`** configurado en las reglas de protección de `develop` y `main`.

![Configuración nativa de GitHub Advanced Security](evidencias-eft-javier/06-seguridad/01-ghas-advanced-security.png)

![Resumen de Security Overview](evidencias-eft-javier/06-seguridad/02-security-overview.png)

![Job de Docker Scout aprobado](evidencias-eft-javier/04-docker/03-docker-scout-job.png)

- [Ver pestaña Security en GitHub](https://github.com/caro-flefil-grupo9/AUY1102-EA2/security)
- [Ver configuración Advanced Security](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/security_analysis)

### Gestión de Repository Secrets y Variables

Se verificaron los 4 **Repository Secrets** existentes (solo por nombre, sin exponer jamás valores):

| Secreto | Jobs que lo consumen | Finalidad |
| :--- | :--- | :--- |
| `DOCKERHUB_USERNAME` | `docker-build-and-test`, `docker-scout`, `deploy-develop-image`, `deploy-production` | Usuario del registro Docker Hub (`fflefil`). |
| `DOCKERHUB_TOKEN` | `docker-scout`, `deploy-develop-image`, `deploy-production` | Token de acceso para análisis Scout y publicación controlada. |
| `SONAR_TOKEN` | `sonarcloud` | Autenticación contra SonarQube Cloud y consulta del Quality Gate. |
| `SNYK_TOKEN` | `snyk-security` | Autenticación para Snyk Code (SAST) y Snyk Open Source (SCA). |

**Diferenciación conceptual aplicada:**
- **Repository Secrets:** credenciales cifradas compartidas por workflows autorizados del repositorio (nunca enviadas a PRs de forks externos).
- **Environment Secrets:** credenciales acotadas exclusivamente a un *GitHub Environment* (p. ej. `production`), accesibles solo tras superar sus reglas de protección.
- **Repository Variables / `env:` del workflow:** configuraciones no sensibles en texto plano (ej. `IMAGE_NAME: auy1102-pipeline`).
- **`GITHUB_TOKEN`:** token temporal generado automáticamente por GitHub Actions con los permisos mínimos declarados en `permissions:`.

![Repository Secrets configurados (solo nombres)](evidencias-eft-javier/07-secretos/01-repository-secrets.png)

- [Ver Actions Secrets en GitHub](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/secrets/actions)

---

## 12. GitHub Environments, Approval Gate y Producción Simulada

### GitHub Environments Configurados (`Settings → Environments`)

Se crearon y verificaron dos entornos nativos en GitHub:

1. **`production`:**
   - **Required reviewers:** `warawara-wiwi` (Javier Caro) y `frflefil` (Francisco Flefil).
   - **Prevent self-review:** **Activado** (impide que quien disparó el despliegue se autoapruebe).
   - **Allow administrators to bypass configured protection rules:** **Desactivado** (`can_admins_bypass: false`).
   - **Deployment branches and tags:** restringido exclusivamente a la rama **`main`**.
2. **`development`:**
   - **Deployment branches and tags:** restringido exclusivamente a la rama **`develop`** (entrega continua sin revisión manual adicional una vez aprobados todos los gates automáticos).

![Lista de GitHub Environments](evidencias-eft-javier/08-approval-gate/01-environments-lista.png)

![Configuración del entorno production y Approval Gate](evidencias-eft-javier/08-approval-gate/02-environment-production.png)

- [Ver GitHub Environments](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/environments)

### Diferencia entre los 5 Controles de Calidad y Gobernanza

| Control | Mecanismo | Momento | Naturaleza |
| :--- | :--- | :--- | :--- |
| **Coverage Gate** | `coverageThreshold: 80%` en `jest.config.js` | Cada PR y push | Automático (cuantitativo) |
| **Quality Gate** | SonarQube Cloud (`-Dsonar.qualitygate.wait=true`) | PR y push a `main` | Automático (calidad estática) |
| **Security Gate** | Docker Scout + Snyk + GHAS (CodeQL, Deps, Gitleaks) | PR y push | Automático (seguridad) |
| **Pull Request Review** | Branch Protection (≥1 aprobación independiente) | Antes del merge a `develop`/`main` | Humano (revisión de código) |
| **Approval Gate** | GitHub Environment `production` (`prevent_self_review`) | Después del merge a `main`, antes de desplegar | Humano (autorización de despliegue) |

### Producción Simulada y Control de Concurrencia / Vigencia

```mermaid
sequenceDiagram
    participant Dev as Integrante (Merge a main)
    participant CI as GitHub Actions (Gates CI/Sec/Acc)
    participant Env as Environment production (Approval Gate)
    participant Rev as Revisor Independiente
    participant Sim as Runner Producción Simulada
    participant DH as Docker Hub

    Dev->>CI: Push a main tras PR revisado
    CI->>CI: Build + Coverage >=80% + Acceptance + Scout + Sonar + Snyk + GHAS
    CI->>Env: Solicita autorización de despliegue
    Env->>Rev: Notifica aprobación pendiente (sin autoaprobación)
    Rev->>Env: Aprueba despliegue
    Env->>Sim: Inicia job deploy-production (concurrency: production-deployment)
    Sim->>Sim: Verifica vigencia commit == HEAD de origin/main
    Sim->>Sim: Descarga imagen verificada, ejecuta contenedor y revalida aceptación
    Sim->>DH: Publica tags autorizados latest y sha-<commit>
```

> **Transparencia arquitectónica:** la publicación de una imagen en Docker Hub **no equivale** a ejecutar la aplicación en producción. El job `deploy-production` realiza un **despliegue simulado y temporal** ejecutando el contenedor verificado dentro de un runner `ubuntu-latest` de GitHub Actions (`auy1102-prod-sim`), validando usuario no root (`node`), `NODE_ENV=production`, salida de arranque y suite de aceptación antes de publicar `latest` y `sha-<commit>`. Además, la verificación `git ls-remote origin refs/heads/main` junto con `concurrency: { group: production-deployment, cancel-in-progress: false }` garantiza que una aprobación tardía sobre un commit antiguo **nunca sobrescriba** una versión productiva más reciente.

> **Estado de demostración en vivo del Approval Gate:** la infraestructura y el workflow están configurados y verificados; la ejecución real pausada en espera de aprobación humana sobre `main` ocurrirá al integrarse el pipeline en `main` durante la etapa de cierre coordinada con Francisco Flefil (no se fabricaron capturas anticipadas ni se fusionó prematuramente a `main`).

---

## 13. Registro Centralizado de Errores, Diagnósticos y Correcciones

| # | Clasificación | Actividad | Commit origen | Ejecución fallida | Causa identificada | Corrección aplicada | Commit corrección | Ejecución posterior | Resultado |
| :-: | :--- | :--- | :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| H1 | *Antecedente EA3* | Análisis Docker Scout | `92b90d7` | [Run #45207831991](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/45207831991) | CVE-2026-59873 crítica en `tar@6.2.1` dentro de `node:20.20.0-alpine`. | Endurecimiento stage `production` con `node:22-alpine`, eliminación de `npm/yarn/corepack` y `USER node`. | [`a63f0dd`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/a63f0dd) | [Run #45898282462](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/45898282462) | **Resuelto (EA3)** |
| H2 | *Antecedente EA3* | Snyk Code (SAST) | `a63f0dd` | [Run #45208709318](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/45208709318) | Hallazgo HIGH de XSS en `src/quality/insecure-1-object.ts`. | Sanitización estricta + escape HTML + pruebas unitarias. | [`e82c5f4`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/e82c5f4) | [Run #45898282462](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/45898282462) | **Resuelto (EA3)** |
| E1 | **Fallo real por nueva política** | Activación Coverage Gate 80% | [`5f71940`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/5f71940aace385b2ef5f0defee0c3bd326656ac5) | [Run #48178995017](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017) ([Job](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017/job/147876564987)) | Cobertura base insuficiente (`70,96%` stmts/lines y `76,92%` funcs < `80%`). | Ampliación legítima de pruebas unitarias (`EnumValueObject`, `StringValueObject`, `errores-object`, `DateValueObject.prototype.format`). | [`6b6f458`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/6b6f458f097f7ff43755de1fc814e23fde53d904) | [Run #48179728193](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179728193) | **Resuelto (81,81% stmts)** ✅ |
| E2 | **Defecto real descubierto** | Auditoría de pruebas existentes | Base EA3 (`ee93cf6`) | Detectado en revisión de código + [Run #48179557112](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179557112) (aún bajo 80%) | `NumberValueObject` y `StringValueObject` usaban `IntegerMother.random()` / `WordMother.random()` sin garantía de orden o no-colisión (flaky tests) y `undefined` en títulos de test. | Reemplazo por entradas deterministas y casos límite explícitos. | [`aebf53a`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/aebf53afce4796a6d1841bce3d73631fb2c965ef) | [Run #48179728193](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179728193) | **Resuelto (0 flaky)** ✅ |
| E3 | **Prueba negativa controlada** | Validación de bloqueo en `Acceptance Testing` | [`3c675ed`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/3c675ed5f57f327adcfd893fab46a0944e44a681) | [Run #48180966265](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265) ([Job](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265/job/147884688215)) | Bandera diagnóstica explícita `ACCEPTANCE_DIAGNOSTIC_FAIL=true` provocando fallo en `AC-DIAG-NEG`. | Retiro de la bandera diagnóstica tras capturar evidencia de bloqueo y artefacto. | [`7f5d246`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/7f5d246299c0271fdc9394c22dd7fb7f1097fbb4) | [Run #48181616546](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546) | **Verificado y restaurado** ✅ |
| E4 | **Incidencia local de herramienta** | Validación local Docker Desktop | N/A (local Windows) | `com.docker.service` detenido (`Manual`) | Daemon Docker Desktop detenido en Windows sin elevación activa. | Validación completa de build multi-stage, pruebas en contenedor, aceptación y Scout ejecutada de forma real en runners `ubuntu-latest` de GitHub Actions. | N/A | [Run #48181616546](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546) | **Mitigado en CI real** ✅ |
| E5 | **Defecto real reservado** | Auditoría de `DateValueObject` | Base docente | Pendiente (reservado) | Condición invertida en `checkDateIsValue`: `if (!Number.isNaN(new Date(date).getTime()))` lanza error ante fechas válidas. | **Reservado exclusivamente a Francisco Flefil** mediante rama `hotfix/1.0.1` + prueba de regresión. | Pendiente | Pendiente | **Reservado a Francisco** |

---

## 14. Métricas DORA

| Métrica DORA | Definición | Estado y datos reales en este proyecto |
| :--- | :--- | :--- |
| **Deployment Frequency** (Frecuencia de despliegue) | Qué tan seguido el equipo despliega exitosamente a producción. | **0 despliegues simulados en producción EFT aún** (el entorno `production` con Approval Gate fue creado en esta etapa y su primer despliegue real ocurrirá tras la integración en `main` con Francisco). En EA3 existieron 2 publicaciones a `latest` (`PR #7` y `PR #9`), no equivalentes a despliegues con Approval Gate. |
| **Lead Time for Changes** (Tiempo de entrega de cambios) | Tiempo desde el commit hasta su llegada a producción. | En PR #11 (hasta validación lista para revisión en `develop`): ~20 minutos desde commit `4b0c920` (`22:37 UTC`) hasta Run verde `48181616546` (`22:58 UTC`). El Lead Time total hasta `production` se medirá tras el merge aprobado a `main`. |
| **Change Failure Rate** (Tasa de fallo de cambios) | Porcentaje de despliegues en producción que provocan incidentes o rollback. | **No disponible todavía** (aún no existen despliegues productivos EFT; los fallos en CI previos al merge como `#48178995017` y `#48180966265` **no** constituyen incidentes de producción, sino prevención temprana Shift-Left). |
| **Mean Time to Restore (MTTR)** | Tiempo promedio de recuperación tras una falla en producción. | **No disponible todavía** (sin incidentes productivos registrados). Como referencia interna de remediación en CI: el fallo de cobertura `#48178995017` (`22:41 UTC`) fue remediado y verificado en verde en `#48179728193` (`22:47 UTC`, ~6 minutos). |

---

## 15. Contribuciones por Integrante

### Contribuciones de Javier Caro (`warawara-wiwi` — Etapa 1 completada)

- Auditoría integral del repositorio, preservación de EA2/EA3 y etiqueta histórica `ea3-final`.
- Evolución incremental de [`.github/workflows/ci-cd-ep3.yml`](.github/workflows/ci-cd-ep3.yml): disparadores (`PR/push` a `develop` y `main`), eliminación de `latest` desde PRs, resguardo contra forks, retención de artefactos y preservación de reportes ante fallos.
- Activación y demostración real de fallo del **Coverage Gate 80%** (`#48178995017`), corrección de pruebas inestables (*flaky tests*) y superación del umbral (**81,81%** sentencias / **80,95%** líneas / **87,50%** ramas / **88,37%** funciones en `#48179728193`).
- Implementación de pruebas de integración, suite de **Acceptance Testing** dentro del contenedor de producción (`#48180481417`, `#48181616546`), prueba negativa controlada (`#48180966265`) y benchmark de estrés local.
- Higiene de `.dockerignore` y `sonar-project.properties`, validación de Docker Scout, GHAS y Repository Secrets.
- Configuración administrativa real de GitHub Environments (`production` con revisores `warawara-wiwi` + `frflefil`, `prevent_self_review: true`, `can_admins_bypass: false`; `development` en `develop`) y Branch Protection Rules en `main` y `develop`.
- Documentación principal (`EVALUACION_EFT.md`), 18 capturas auténticas en `evidencias-eft-javier/` y preparación del [PR #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) para revisión independiente de Francisco.

![Pull Request #11 con 9 checks exitosos y bloqueo por revisión requerida](evidencias-eft-javier/02-pipeline/01-pr11-checks-aprobados.png)

### Contribuciones de Francisco Flefil (`frflefil` — Reservado para Etapa 2)

> **Sección reservada — pendiente de ejecución por Francisco Flefil (`frflefil`) en el Prompt Maestro 2:**
> 1. Revisión independiente y aprobación del [PR #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) (`feature/eft-javier-ci-cd` → `develop`) y validación de `push` a `develop`.
> 2. Integración controlada de la nueva arquitectura CI/CD hacia `main` (con revisión independiente de Javier) y primera ejecución real del Approval Gate en `production`.
> 3. Implementación de `NumberValueObject.isDifferentThan` mediante **TDD** (Red → Green → Refactor) en rama `feature/eft-francisco-number`.
> 4. Corrección del defecto de validación invertida en `src/value-object/primitives/date-value-object.ts` mediante rama `hotfix/1.0.1` desde `main` + pruebas de regresión + reintegración a `develop`.
> 5. Preparación de rama `release/1.1.0`, aplicación de **Semantic Versioning** definitivo (`1.0.1`, `1.1.0`), evidencias propias de Francisco y actualización final de esta sección.

---

## 16. Matriz de Cumplimiento de la Pauta Oficial

| Requisito oficial | Estado actual | Referencia / Observación |
| :--- | :--- | :--- |
| Repositorio original del semestre (público y fork del docente) | **CUMPLIDO Y VERIFICADO** | [caro-flefil-grupo9/AUY1102-EA2](https://github.com/caro-flefil-grupo9/AUY1102-EA2) |
| Estrategia de branching (`main`, `develop`, `feature`, `release`, `hotfix`) | **IMPLEMENTADO, PENDIENTE DE INTEGRACIÓN** | Documentada y activa en `main`/`develop`/`feature`; `hotfix` y `release` reservados a Francisco. |
| Pull Requests y protección de ramas | **CUMPLIDO Y VERIFICADO** | PR #11 activo; Branch Protection con `enforce_admins: true` en `main` y `develop`. |
| Nueva funcionalidad (`isDifferentThan` + TDD) | **RESERVADO PARA FRANCISCO** | Etapa 2 (`feature/eft-francisco-number`). |
| Hotfix (`DateValueObject` + prueba de regresión) | **RESERVADO PARA FRANCISCO** | Etapa 2 (`hotfix/1.0.1`). |
| Release y Semantic Versioning definitivo | **RESERVADO PARA FRANCISCO** | Etapa 2 (`release/1.1.0`, tags `1.0.1` / `1.1.0`). |
| Dockerfile multi-stage + compilación + pruebas dentro de Docker | **CUMPLIDO Y VERIFICADO** | [`Dockerfile`](Dockerfile) + [Job `147885775564`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147885775564). |
| Coverage Gate (80%) con fallo real y remediación | **CUMPLIDO Y VERIFICADO** | Fallo [`#48178995017`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017) → Éxito [`#48179728193`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179728193) (81,81% stmts). |
| Pruebas de integración, aceptación (`Acceptance Testing`) y estrés | **CUMPLIDO Y VERIFICADO** | [Job `147886720596`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546/job/147886720596) + negativa controlada [`#48180966265`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265). |
| Disparadores `push` a `develop` y `PR` a `main` | **IMPLEMENTADO, PENDIENTE DE INTEGRACIÓN** | Configurados en `ci-cd-ep3.yml` (PR #11); se activarán en `develop`/`main` al fusionarse. |
| SonarQube Cloud + Quality Gate | **CUMPLIDO Y VERIFICADO** | Proyecto activo (`new_coverage >= 80%`); disparo añadido también a `push` en `main`. |
| GitHub Advanced Security (Deps, Secretos, Push Protection, CodeQL) | **CUMPLIDO Y VERIFICADO** | [`ghas-security.yml`](.github/workflows/ghas-security.yml) + `Settings → Advanced Security`. |
| Snyk (SAST + SCA) y Docker Scout | **CUMPLIDO Y VERIFICADO** | Docker Scout 0 críticas en `#48181616546`; Snyk configurado en `main`. |
| GitHub Environments y Approval Gate | **PENDIENTE DE APROBACIÓN** | Entornos `production` y `development` configurados y verificados; primera aprobación real tras merge a `main`. |
| Producción simulada y bloqueo de despliegue | **IMPLEMENTADO, PENDIENTE DE INTEGRACIÓN** | Job `deploy-production` con control de vigencia y concurrencia listo en `ci-cd-ep3.yml`. |
| Registro de errores, commits descriptivos, documentación y evidencias | **CUMPLIDO Y VERIFICADO** | 9 commits técnicos + `EVALUACION_EFT.md` + 18 capturas en `evidencias-eft-javier/`. |

---

## 17. Accesos Directos para la Presentación

- **Pull Request principal de Javier:** [PR #11 — EFT: CI/CD, calidad, seguridad y despliegue controlado](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11)
- **Ejecución final en verde (PR #11):** [Run #48181616546](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48181616546)
- **Ejecución fallida Coverage Gate 80%:** [Run #48178995017](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017) · [Job Jest fallido](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017/job/147876564987)
- **Ejecución exitosa tras ampliar cobertura:** [Run #48179728193](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48179728193)
- **Prueba negativa controlada de aceptación:** [Run #48180966265](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265) · [Job Acceptance fallido](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48180966265/job/147884688215)
- **GitHub Environments (Approval Gate):** [Settings → Environments](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/environments)
- **Protección de ramas (`main` y `develop`):** [Settings → Branches](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/branches)
- **GitHub Advanced Security:** [Security Overview](https://github.com/caro-flefil-grupo9/AUY1102-EA2/security) · [Settings → Advanced Security](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/security_analysis)
- **Repository Secrets:** [Settings → Secrets and variables → Actions](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/secrets/actions)
- **Servicios externos:** [Docker Hub (`fflefil/auy1102-pipeline`)](https://hub.docker.com/r/fflefil/auy1102-pipeline/tags) · [SonarQube Cloud](https://sonarcloud.io/project/overview?id=caro-flefil-grupo9_AUY1102-EA2)
- **Evaluaciones anteriores preservadas:** [`EVALUACION_EA2.md`](EVALUACION_EA2.md) · [`EVALUACION_EA3.md`](EVALUACION_EA3.md) · Etiqueta [`ea3-final`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/ea3-final)
