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

> **Estado final del documento:** **CIERRE DEFINITIVO COMPLETADO Y VERIFICADO.** Todas las integraciones del Examen Final Transversal fueron revisadas independientemente y fusionadas mediante *Create a merge commit* ([PR #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11), [PR #12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12), [PR #13](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13), [PR #14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14), [PR #15](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15) y [PR #16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16)), con **3 despliegues simulados en producción aprobados en vivo vía Approval Gate** (`5102945`, `7deb716` y `2e09160`), **tags anotados [`v1.0.1`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.0.1) y [`v1.1.0`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.1.0)**, **100% de cobertura global** (17 suites, 59/59 pruebas, 8/8 aceptación) y **SonarQube Cloud Quality Gate `OK`** en `main` (`0` bugs, `0` vulnerabilidades, `0` code smells, `100.0%` cobertura).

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
15. [Desarrollo, pruebas y versionamiento — Francisco Flefil](#desarrollo-pruebas-y-versionamiento--francisco-flefil)
16. [Contribuciones por Integrante](#15-contribuciones-por-integrante)
17. [Matriz de Cumplimiento de la Pauta Oficial](#16-matriz-de-cumplimiento-de-la-pauta-oficial)
18. [Guía de demostración y accesos directos](#guía-de-demostración-y-accesos-directos)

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
| **Planificación y diseño** | Modelo de ramas GitFlow adaptado, distribución 80/20 de responsabilidades, definición de umbrales (Coverage Gate 80%, criterios AC-01..AC-08). | Completado y verificado |
| **Desarrollo y versionamiento** | Ramas `feature/*`, `hotfix/*`, `release/*`, commits descriptivos en formato *Conventional Commits*, identidad individual (`warawara-wiwi` / `frflefil`), tags anotados `v1.0.1` y `v1.1.0`. | Completado y verificado |
| **Integración Continua (CI)** | Compilación TypeScript (`tsc`), pruebas unitarias + integración + regresión, Coverage Gate (Jest 100%), Docker Build multi-stage, Docker Scout, GHAS (Dependency Review, Gitleaks, CodeQL). | Completado y verificado (PR #11–#16) |
| **Calidad y Seguridad (DevSecOps)** | SonarQube Cloud (Quality Gate `OK` en `main`), Snyk Code (SAST), Snyk Open Source (SCA), Docker Scout (0 CVEs críticas), GitHub Secret Protection + Push Protection. | Completado y verificado |
| **Entrega Continua (CD)** | Artefactos persistentes (`jest-coverage`, `docker-production-image`, `acceptance-test-report`, `production-deployment-report`), publicación controlada a `develop` (3 ejecuciones) y entorno `production` con **Approval Gate** humano. | Completado y verificado en vivo |
| **Despliegue Simulado y Operación** | Ejecución efímera y verificada del contenedor endurecido (`USER node`, `NODE_ENV=production`) en runner GitHub Actions + publicación de `latest` y `sha-<commit>` solo tras aprobación independiente. | Completado y verificado (3 despliegues en `main`) |

---

## 4. Estrategia de Branching y Protección de Ramas

### Modelo GitFlow Adaptado al Contexto Académico

Se adopta un **GitFlow adaptado** que conserva la rama `master` como registro histórico inmutable de la EA2 y utiliza `main` como rama estable de producción simulada:

| Tipo de rama | Propósito | Estado actual |
| :--- | :--- | :--- |
| `master` | Conservación histórica intacta de la Evaluación Parcial 2 (`ff769832`). | Intacta |
| `main` | Código estable y origen exclusivo del despliegue simulado en producción (`2e09160` en release `v1.1.0`). | Protegida y desplegada |
| `develop` | Rama principal de integración continua y publicación de imagen `develop` (`05850c3`). | Protegida e integrada |
| `feature/*` | Desarrollo aislado de mejoras o funcionalidades (`feature/eft-javier-ci-cd` fusionada en PR #11; `feature/eft-francisco-number` fusionada en PR #13). | Fusionadas (historial preservado) |
| `hotfix/*` | Corrección urgente sobre la base estable de producción con reintegración a `develop` (`hotfix/1.0.1` fusionada en PR #14 → `main` y PR #15 → `develop`). | Fusionada (`v1.0.1`, historial preservado) |
| `release/*` | Consolidación y versionamiento semántico previo a `main` (`release/1.1.0` fusionada en PR #16 → `main`). | Fusionada (`v1.1.0`, historial preservado) |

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
    commit id: "c6bab12 docs: EFT base"
    checkout develop
    merge feature/eft-javier-ci-cd id: "PR #11 merged (878774c)"
    branch feature/eft-francisco-number
    checkout feature/eft-francisco-number
    commit id: "9b0a5b1 RED isDifferentThan"
    commit id: "6144948 GREEN isDifferentThan"
    commit id: "2d0d84b test: AC-03"
    checkout develop
    merge feature/eft-francisco-number id: "PR #13 merged (395d6bc)"
    checkout main
    merge develop id: "PR #12 merged (5102945)"
    branch hotfix/1.0.1
    checkout hotfix/1.0.1
    commit id: "33b152f repro DateVO bug"
    commit id: "29ccb72 fix: DateVO"
    commit id: "c315da8 test: regression + AC-08"
    commit id: "e96c447 chore: 1.0.1"
    checkout main
    merge hotfix/1.0.1 id: "PR #14 merged (7deb716)" tag: "v1.0.1"
    checkout develop
    merge hotfix/1.0.1 id: "PR #15 merged (05850c3)"
    branch release/1.1.0
    checkout release/1.1.0
    commit id: "3445bea chore: 1.1.0"
    commit id: "cd90e39 sync main"
    checkout main
    merge release/1.1.0 id: "PR #16 merged (2e09160)" tag: "v1.1.0"
```

![Ramas finales del repositorio en GitHub](evidencias-eft-javier/09-cierre-final/11-ramas-finales.png)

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
- **`1.0.0` (base inicial):** versión original en `package.json` heredada de EA3 e integrada con la base CI/CD EFT en `main` mediante [PR #12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12) (`5102945`, [Run #49160916909](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49160916909)).
- **`v1.0.1` (PATCH — publicada y etiquetada):** corrección retrocompatible de `DateValueObject.checkDateIsValue` con pruebas de regresión y `AC-08` integrada vía [PR #14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14) (`7deb7161acfe64cbf5bbf9b775d9b510dc78ec9c`), desplegada tras Approval Gate en [Run #49164007226](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49164007226) (`sha-7deb716`, digest `sha256:55506531f03b...`) y etiquetada con el tag anotado [**`v1.0.1`**](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.0.1).
- **`v1.1.0` (MINOR — versión definitiva publicada y etiquetada):** nueva funcionalidad retrocompatible `NumberValueObject.isDifferentThan` (TDD) consolidada junto con el hotfix `1.0.1` y la arquitectura CI/CD EFT vía [PR #16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16) (`2e091605b7e0591460306e40486d7203621f3aec`), desplegada tras Approval Gate definitivo en [Run #49168250711](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711) (`latest` y `sha-2e09160`, digest `sha256:563b26f50c33...`) y etiquetada con el tag anotado [**`v1.1.0`**](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.1.0).
- **Independencia entre tags Git y etiquetas Docker:** los tags semánticos de Git (`v1.0.1`, `v1.1.0`) se crearon manualmente sobre los SHAs estables ya desplegados en `main` y son independientes de la publicación de etiquetas Docker (`latest` y `sha-<commit>`) realizada por el pipeline productivo.

![Tags semánticos publicados en GitHub (ea3-final, v1.0.1 y v1.1.0)](evidencias-eft-javier/09-cierre-final/10-tags-finales.png)

- [Ver tags en GitHub](https://github.com/caro-flefil-grupo9/AUY1102-EA2/tags)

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
| **Referencia EA2 / EA3** (sin umbral global) | 12 | 24/24 (100%) | 70,96% | 83,33% | 76,92% | 70,96% | N/A (umbral no activo aún) |
| **Línea base EFT** (activación umbral 80%, Javier) | 12 | 24/24 (100%) | 70,96% | 83,33% | 76,92% | 70,96% | **FALLA** (Stmts, Lines, Funcs < 80%) |
| **Tras remediación Javier** (PR #11) | 15 (14 unit + 1 integ) | 48/48 (100%) | 81,81% | 87,50% | 88,37% | 80,95% | **APRUEBA** ✅ |
| **Feature TDD Francisco** (`isDifferentThan`, PR #13) | 16 (15 unit + 1 integ) | 51/51 (100%) | 82,08% | 87,50% | 88,63% | 81,25% | **APRUEBA** ✅ |
| **Hotfix + Regresión Francisco** (`DateValueObject`, PR #14) | 16 (15 unit + 1 integ) | 56/56 (100%) | 100% | 100% | 100% | 100% | **APRUEBA** ✅ |
| **Consolidado final `release/1.1.0`** (PR #16 → `main`, `v1.1.0`, Run `#49168250711`) | **17 (16 unit + 1 integ)** | **59/59 (100%)** | **100%** | **100%** | **100%** | **100%** | **APRUEBA** ✅ |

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
| **AC-03** | Comparaciones numéricas válidas, casos límite y método `isDifferentThan` en `NumberValueObject` (ampliado por Francisco en PR #13). |
| **AC-04** | Operaciones con cadenas, cadena vacía y longitudes límite (5 y 30) en `StringValueObject`. |
| **AC-05** | Aceptación de valores válidos y rechazo controlado de valores inválidos en `EnumValueObject`. |
| **AC-06** | Neutralización XSS y parametrización SQL en los módulos compilados de `dist/quality/`. |
| **AC-07** | Contrato de contenedor productivo: `NODE_ENV=production` y ejecución sin privilegios root (`uid !== 0`). |
| **AC-08** | Aceptación de fechas ISO válidas, comparación de intervalos y rechazo controlado vía `throwErrorForInvalidDate` en `DateValueObject` (agregado por Francisco en PR #14). |

#### Diferenciación Conceptual de Pruebas y Metodologías
- **Prueba unitaria:** verifica de forma aislada una clase o método específico (ej. `NumberValueObject.isDifferentThan`, `DateValueObject.checkDateIsValue`).
- **Prueba de integración:** valida la interacción conjunta entre múltiples módulos (`test/integration/value-objects-pipeline.integration.test.ts`).
- **Prueba de aceptación:** verifica criterios de negocio/contrato sobre el artefacto final compilado dentro del contenedor de producción (`test/acceptance/acceptance.cjs`, `AC-01`..`AC-08`).
- **Prueba de regresión:** asegura que un defecto ya corregido no reaparezca y que el comportamiento existente permanezca intacto (`test/value-object/primitives/DateValueObject/validation.test.ts`).
- **TDD / BDD / ATDD:** en este proyecto se aplicó **TDD** (Red → Green → Refactor) en `NumberValueObject.isDifferentThan` y principios de **ATDD/BDD** (criterios de aceptación explícitos verificables sobre el artefacto compilado) sin introducir frameworks externos no utilizados como Cucumber.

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
- **Hallazgo de auditoría y mejora aplicada:** la rama `main` en SonarQube Cloud mantenía su último análisis desde el commit `ff769832` (EA2, 12 vulnerabilidades históricas ya remediadas en EA3) porque en EA3 SonarCloud solo corría en `pull_request` hacia `main`. En el EFT se incorporó además la ejecución en `push` a `main` y se actualizaron las exclusiones (`evidencias-ea3-javier/**,evidencias-eft-javier/**,evidencias-eft-francisco/**`), de modo que al integrarse en `main` el panel principal reflejará el código saneado y la cobertura `lcov.info` actualizada.
- **Resultado definitivo en `main` (`v1.1.0`, commit [`2e09160`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/2e091605b7e0591460306e40486d7203621f3aec), Run [`#49168250711`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711), analizado el `2026-12-13T21:49:25Z`):** Quality Gate **`OK`**, **`coverage = 100.0%`**, **`bugs = 0` (`A`)**, **`vulnerabilities = 0` (`A`)**, **`code_smells = 0` (`A`)**, **`security_hotspots = 0` (`A`)**, **`duplicated_lines_density = 0.0%`**. Las 12 vulnerabilidades históricas de EA2 quedaron completamente superadas en el análisis principal de `main`.
- **Validaciones en PRs de cierre (PR #12, PR #14 y PR #16):** Quality Gate **`OK`**, `new_coverage = 100.0%`, `0` hallazgos nuevos.
- **Diferenciación de métricas:** cobertura global de Jest (`100%`), cobertura reportada en SonarQube Cloud (`100.0%`), porcentaje de pruebas aprobadas (`59/59 = 100%`) y estado del Quality Gate (`OK`) son métricas complementarias y no equivalentes.

![Panel final de SonarQube Cloud en main tras release v1.1.0 (Quality Gate OK, 100% cobertura, 0 hallazgos)](evidencias-eft-javier/09-cierre-final/12-sonarcloud-main-final.png)

- [Ver proyecto en SonarQube Cloud](https://sonarcloud.io/project/overview?id=caro-flefil-grupo9_AUY1102-EA2)

---

## 11. Análisis de Seguridad, GitHub Advanced Security y Repository Secrets

### Controles DevSecOps Integrados

| Control | Tipo | Umbral / Comportamiento | Verificación EFT |
| :--- | :--- | :--- | :--- |
| **Docker Scout** | SCA de imagen Docker | `only-severities: critical`, `exit-code: true`, SARIF a GitHub Security | **0 CVEs críticas** en el despliegue definitivo `v1.1.0` ([Job `151253328122`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151253328122)) — verifica cumplimiento del umbral crítico configurado, sin afirmar ausencia total de severidades menores. |
| **Snyk Code (SAST)** | Análisis estático | `--severity-threshold=high`, SARIF a GitHub Security | **Aprobado** en PR #12, PR #14, PR #16 y push definitivo `v1.1.0` ([Job `151252727109`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151252727109)). |
| **Snyk Open Source (SCA)** | Dependencias producción | `--severity-threshold=critical` sobre `npm ci --omit=dev` | **Aprobado** en PR #12, PR #14, PR #16 y push definitivo `v1.1.0` ([Job `151252727109`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151252727109)). |
| **GHAS Dependency Review** | Dependencias en PR | `fail-on-severity: critical` (`ghas-security.yml`) | **Aprobado** en todos los PRs #11–#16 ([PR #16 Job `151250269802`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49167475309/job/151250269802)); 0 dependencias vulnerables introducidas por el EFT. |
| **GHAS CodeQL SAST** | Análisis estático | `javascript-typescript` + regla nativa *High or higher* + check obligatorio `CodeQL` en protección de ramas | **0 alertas abiertas** ([Run `#49168250711` Job `151252727229`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151252727229)). |
| **GHAS Secret Scanning + Push Protection + Gitleaks** | Detección de secretos | Nativos activos en GitHub + Gitleaks v8.21.2 en CI (`--redact`) | **0 alertas abiertas** ([Run `#49168250711` Job `151252727069`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151252727069)). |
| **Dependabot Alerts & Security Updates** | Supply chain | Activos en `Settings → Advanced Security` + `.github/dependabot.yml` | **79 alertas abiertas heredadas** del repositorio académico base (`5 critical`, `43 high`, `26 medium`, `5 low` — **74 de desarrollo** y **5 de runtime**); se conserva abierto sin fusionar el [PR #4](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/4) heredado de Dependabot para no introducir actualizaciones masivas disruptivas durante el cierre. |

> **Alcance y transparencia en seguridad:** la aprobación de los controles obligatorios (Docker Scout `critical`, Snyk Code/SCA, CodeQL, Gitleaks y Dependency Review) confirma que el código propio y el artefacto productivo cumplen los umbrales definidos, pero **no implica ausencia absoluta de vulnerabilidades** en el árbol heredado de dependencias npm (`79` alertas Dependabot documentadas arriba, mayoritariamente en `devDependencies`).

![Estado final de Security Overview en GitHub](evidencias-eft-javier/09-cierre-final/13-seguridad-final.png)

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

> **Estado de demostración en vivo del Approval Gate:** **VERIFICADO EN VIVO EN 3 DESPLIEGUES PRODUCTIVOS CONSECUTIVOS.** En los tres merges realizados por `warawara-wiwi` hacia `main`, `prevent_self_review: true` bloqueó la autoaprobación (`current_user_can_approve: false`) y exigió la autorización independiente de **`frflefil`**:
> 1. **Infraestructura EFT base (`1.0.0`, PR #12, `5102945`):** [Run #49160916909](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49160916909) → aprobado por `frflefil` → [Job `151230238164`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49160916909/job/151230238164) publicó `latest` y `sha-5102945` (`sha256:ec2aa811da54...`).
> 2. **Hotfix `v1.0.1` (PR #14, `7deb716`):** [Run #49164007226](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49164007226) → aprobado por `frflefil` → [Job `151240105785`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49164007226/job/151240105785) publicó `latest` y `sha-7deb716` (`sha256:55506531f03b...`).
> 3. **Release definitiva `v1.1.0` (PR #16, `2e09160`):** [Run #49168250711](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711) → pausado en **`Waiting`** tras superar los 6 controles previos → aprobado independientemente por `frflefil` → [Job `151253596187`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151253596187) verificó vigencia de `main`, ejecutó el contenedor como `node (uid=1000)`, revalidó **8/8 criterios de aceptación** y publicó en Docker Hub `latest` y `sha-2e09160` con digest idéntico **`sha256:563b26f50c33691e4d19af1653ae72d708d02d8a244bef1a3a2d5067b15294b2`**.

![Approval Gate definitivo v1.1.0 pausado en el workflow (Run #49168250711)](evidencias-eft-javier/09-cierre-final/06-v1.1.0-approval-gate-workflow.png)

![Detalle del job 7 en estado Waiting esperando revisión en production (v1.1.0)](evidencias-eft-javier/09-cierre-final/07-v1.1.0-approval-gate-pendiente.png)

![Despliegue productivo definitivo v1.1.0 aprobado por frflefil y completado en verde (Run #49168250711)](evidencias-eft-javier/09-cierre-final/08-v1.1.0-despliegue-exitoso.png)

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
| E5 | **Defecto real resuelto (Hotfix)** | Validación invertida en `DateValueObject` | [`33b152f`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/33b152f640961736b313f3d64aecc865670ddd98) | [Run #48555913498](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48555913498) ([Job](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48555913498/job/149184967411)) | Condición invertida en `checkDateIsValue`: `if (!Number.isNaN(new Date(date).getTime()))` rechazaba fechas válidas y omitía `throwErrorForInvalidDate` en inválidas. | Corrección mínima (`if (Number.isNaN(...))`) + suite de regresión + `AC-08` en `hotfix/1.0.1` (PR #14 / PR #15). | [`29ccb72`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/29ccb720920f86b8ed76f1f22d04e0c702f3a8cb) · [`c315da8`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/c315da8b879e185b1392ac9435c6ee65f04c39cf) | [Run #48557147237](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48557147237) | **Resuelto (100% cobertura, PR #14)** ✅ (Francisco Flefil) |
| E6 | **Etapa RED de TDD** | Nueva funcionalidad `NumberValueObject.isDifferentThan` | [`9b0a5b1`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/9b0a5b1789e297d9cd60d0b064aa0c425764dc45) | [Run #48441928810](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441928810) ([Job](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441928810/job/148795589535)) | Comportamiento esperado de etapa RED: `TypeError: actualAge.isDifferentThan is not a function` antes de implementar el método; bloqueó aceptación y publicación. | Implementación mínima GREEN (`this.value !== otherNumber.value`) y verificación en `AC-03` (`feature/eft-francisco-number`, PR #13). | [`6144948`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/6144948e218f2fa4a4b5e4308124c01f6fd137e8) · [`2d0d84b`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/2d0d84bf26a1b7de9dc5a367ab7f9ea38834a41f) | [Run #48442444309](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48442444309) · [Run #48442895128](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48442895128) | **Completado (TDD RED→GREEN→REFACTOR, PR #13)** ✅ (Francisco Flefil) |
| E7 | **Incidencia externa transitoria** | SonarCloud API en PR #14 (`hotfix/1.0.1`) | [`e96c447`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/e96c4478c291130adf83a7a39a8b6ee07fb295f9) | [Run #48557147237](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48557147237) ([Job `149190377731`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48557147237/job/149190377731)) | Respuesta transitoria `HTTP 502` de `https://sonarcloud.io/api/settings/values.protobuf` (error externo de servicio, sin defectos de código). | Reejecución únicamente del job fallido en GitHub Actions sin modificar código ni desactivar reglas. | N/A (re-run) | [Job `149191475879`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48557147237/job/149191475879) | **Resuelto (Quality Gate OK)** ✅ (Francisco Flefil) |
| E8 | **Incidencia externa transitoria (Cierre)** | Descarga de binario `docker-scout-action` en `develop` (tras PR #13) | [`395d6bc`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/395d6bc933c1cd970ed0cc3b7971e95ef721d44d) | [Run #49166397126](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49166397126) ([Job `151247574715`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49166397126/job/151247574715)) | Error externo `Unexpected HTTP response: 403` al descargar el binario `docker-scout-action_linux_amd64` (187,2 MB) en el runner. | Reejecución justificada de jobs fallidos (`gh run rerun --failed`) sin modificar código ni relajar umbrales. | N/A (re-run) | [Run #49166397126](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49166397126) (intento 2) | **Resuelto (Scout OK + `develop` publicado)** ✅ (Javier Caro) |

---

## 14. Métricas DORA

| Métrica DORA | Definición | Estado y datos reales en este proyecto |
| :--- | :--- | :--- |
| **Deployment Frequency** (Frecuencia de despliegue) | Qué tan seguido el equipo despliega exitosamente a producción. | **3 despliegues simulados en `production` EFT aprobados vía Approval Gate** en `main`: PR #12 (`5102945`, [Run #49160916909](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49160916909)), hotfix `v1.0.1` (`7deb716`, [Run #49164007226](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49164007226)) y release definitiva `v1.1.0` (`2e09160`, [Run #49168250711](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711)). Por separado, **3 publicaciones automatizadas en entorno `development`** en `develop` (`878774c` `#48441555148`, `395d6bc` `#49166397126` y `05850c3` `#49167351828`). |
| **Lead Time for Changes** (Tiempo de entrega de cambios) | Tiempo desde el merge/commit hasta su llegada a producción. | En los 3 despliegues productivos en `main` (incluyendo validación CI + pausa humana de Approval Gate): PR #12 `~12m 50s` (`20:38 → 20:51 UTC`), hotfix `v1.0.1` `~12m 45s` (`21:07 → 21:20 UTC`) y release `v1.1.0` `~7m 45s` (`21:47 → 21:55 UTC`). En `develop`: `~2m 11s` por publicación continua (`05850c3`, `#49167351828`). |
| **Change Failure Rate** (Tasa de fallo de cambios) | Porcentaje de despliegues en producción que provocan incidentes o rollback. | **0% (0 incidentes en 3 despliegues simulados en `production` EFT)** (`#49160916909`, `#49164007226`, `#49168250711` aprobados y verificados sin rollback; los fallos en CI previos al merge como `#48178995017`, `#48441928810`, `#48555913498` y el error transitorio `#49166397126` en `develop` no son incidentes de producción). |
| **Mean Time to Restore (MTTR)** | Tiempo promedio de recuperación tras una falla en producción. | **No calculable** (no se registraron incidentes ni degradaciones en producción simulada; muestra insuficiente para calcular MTTR productivo). Como referencia de remediación temprana en CI: Coverage Gate `#48178995017` ~6 min, defecto `DateValueObject` `#48555913498` ~9 min y fallo transitorio Docker Scout `#49166397126` ~2 min. |

---

## Desarrollo, pruebas y versionamiento — Francisco Flefil

### A. Integración del trabajo anterior
1. **Revisión e integración de [PR #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) (`feature/eft-javier-ci-cd → develop`):** revisión técnica independiente de los 10 commits y 41 archivos (verificando 0 modificaciones en `src/`, Coverage Gate 80%, Acceptance Testing, Docker Scout, GHAS, Environments y Branch Protection Rules), aprobación legítima como `frflefil` y merge mediante *Create a merge commit* ([`878774c`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/878774cff7a273b4ab6a1949e07cc32797b80e76)) preservando el historial completo.
2. **Validación de `push` a `develop`:** [Run #48441555148](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441555148) completado 100% en verde, ejecutando `6. Publicación de Imagen de Desarrollo en Docker Hub` ([Job `148795457025`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441555148/job/148795457025)) en el entorno `development` (publicación de `develop` y `sha-878774c` con digest `d6cf525059f5`, sin alterar `latest`).
3. **Integración de base segura hacia `main` ([PR #12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12) `develop → main`):** abierto por `frflefil` (checks aprobados en [Run #48441746109](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441746109)), revisado y fusionado por `warawara-wiwi` en `main` ([`5102945`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/51029452479e969a2a2f1028ffdece37621ffcfc)), disparando el primer *Approval Gate* real en `production` ([Run #49160916909](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49160916909)).

![PR #11 aprobado y fusionado en develop por frflefil](evidencias-eft-francisco/01-integracion/01-pr11-aprobado-fusionado.png)

![Ejecución push a develop en verde con publicación en entorno development](evidencias-eft-francisco/01-integracion/02-develop-push-pipeline-verde.png)

![PR #12 develop hacia main con los 8 controles CI/Calidad/Seguridad en verde](evidencias-eft-francisco/01-integracion/03-pr12-develop-a-main-verde.png)

### B. Hotfix

#### Corrección de DateValueObject

**Problema:** `DateValueObject` rechazaba fechas ISO válidas lanzando `throwErrorForInvalidDate` y dejaba pasar fechas inválidas hasta provocar un `RangeError: Invalid time value` no controlado en `format()`.

**Causa:** Condición booleana invertida en `checkDateIsValue` dentro de `src/value-object/primitives/date-value-object.ts`: `if (!Number.isNaN(new Date(date).getTime()))`.

**Corrección:** Eliminación de la negación lógica en `hotfix/1.0.1` (`if (Number.isNaN(new Date(date).getTime()))`), incorporación de suite de regresión determinista (fechas iguales, anteriores, posteriores, dentro/fuera/borde de intervalo y fechas inválidas en todos los métodos), criterio de aceptación `AC-08` y actualización PATCH `1.0.1` en `package.json` y `package-lock.json`.

**Resultado:** 16/16 suites y 56/56 pruebas aprobadas con **100% de cobertura global**, **8/8 criterios de aceptación en contenedor**, **SonarCloud Quality Gate OK**, **Snyk OK**, **Docker Scout 0 CVEs críticas** y **GHAS OK**. Aprobado independientemente por Javier (`warawara-wiwi`) e integrado vía *Create a merge commit* en `main` ([PR #14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14), `7deb716`, desplegado en [Run #49164007226](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49164007226) y etiquetado [**`v1.0.1`**](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.0.1)) y reintegrado en `develop` ([PR #15](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15), `05850c3`, [Run #49167351828](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49167351828)).

- [Código fuente (`date-value-object.ts`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/blob/29ccb720920f86b8ed76f1f22d04e0c702f3a8cb/src/value-object/primitives/date-value-object.ts)
- [Commit de reproducción (`33b152f`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/33b152f640961736b313f3d64aecc865670ddd98)
- [Pipeline fallido (`#48555913498`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48555913498) · [Job fallido (`149184967411`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48555913498/job/149184967411)
- [Commit de corrección (`29ccb72`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/29ccb720920f86b8ed76f1f22d04e0c702f3a8cb) · [Commit pruebas de regresión y AC-08 (`c315da8`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/c315da8b879e185b1392ac9435c6ee65f04c39cf) · [Commit versión PATCH 1.0.1 (`e96c447`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/e96c4478c291130adf83a7a39a8b6ee07fb295f9)
- [Pipeline exitoso (`#48557147237`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48557147237)
- [Pull Request #14 (`hotfix/1.0.1 → main`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14) · [Pull Request #15 (`hotfix/1.0.1 → develop`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15)

![Fallo real del defecto DateValueObject detectado en CI](evidencias-eft-francisco/02-hotfix/01-hotfix-defecto-fallido-ci.png)

![Pipeline en verde del hotfix 1.0.1 con 100% de cobertura y SonarCloud aprobado](evidencias-eft-francisco/02-hotfix/02-hotfix-pr14-verde-100pct.png)

![Resumen del Pull Request #14 hotfix/1.0.1 hacia main](evidencias-eft-francisco/02-hotfix/03-hotfix-pr14-resumen.png)

### C. Nueva funcionalidad (`NumberValueObject.isDifferentThan` con TDD)

**Descripción y criterios esperados:** Incorporar `isDifferentThan(otherNumber: NumberValueObject): boolean` en `src/value-object/primitives/number-value-object.ts`, devolviendo `true` para valores distintos, `false` para valores iguales y manejando determinísticamente cero, negativos y decimales.

- **Etapa RED ([`9b0a5b1`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/9b0a5b1789e297d9cd60d0b064aa0c425764dc45)):** pruebas unitarias en [`test/value-object/primitives/NumberValueObject/isDifferentThan.test.ts`](test/value-object/primitives/NumberValueObject/isDifferentThan.test.ts) antes de escribir la implementación. Fallo esperado registrado en [Run #48441928810](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441928810) ([Job `148795589535`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441928810/job/148795589535): `TypeError: actualAge.isDifferentThan is not a function`), bloqueando `Acceptance Testing`, `Docker Scout` y publicación.
- **Etapa GREEN ([`6144948`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/6144948e218f2fa4a4b5e4308124c01f6fd137e8)):** implementación mínima `return this.value !== otherNumber.value;` en [`src/value-object/primitives/number-value-object.ts`](src/value-object/primitives/number-value-object.ts). Ejecución en verde en [Run #48442444309](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48442444309) (16 suites, 51/51 pruebas, cobertura 82,08% stmts / 100% en `number-value-object.ts`).
- **Etapa REFACTOR:** revisión de claridad, consistencia con `equalsTo`/`isBiggerThan`/`isSmallerThan` y ESLint/Prettier; se concluyó que no requería modificaciones artificiales.
- **Validación en aceptación ([`2d0d84b`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/2d0d84bf26a1b7de9dc5a367ab7f9ea38834a41f)):** extensión de `AC-03` en `test/acceptance/acceptance.cjs`, verificada en [Run #48442895128](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48442895128).
- **Pull Request:** [PR #13 (`feature/eft-francisco-number → develop`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13) — aprobado independientemente por Javier (`warawara-wiwi`) y fusionado mediante *Create a merge commit* (`395d6bc`, [Run #49166397126](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49166397126), imagen `develop` y `sha-395d6bc` publicada).

![Etapa RED de TDD fallando en CI y bloqueando etapas posteriores](evidencias-eft-francisco/03-tdd/01-tdd-red-fallido-ci.png)

![Etapa GREEN de TDD pasando todos los controles en CI](evidencias-eft-francisco/03-tdd/02-tdd-green-exitoso-ci.png)

![Pull Request #13 feature/eft-francisco-number hacia develop](evidencias-eft-francisco/03-tdd/03-pr13-feature-isdifferentthan.png)

### D. Calidad Conjunta y SonarQube Cloud
- **Cobertura global consolidada (`release/1.1.0`):** **17/17 suites, 59/59 pruebas aprobadas (100%)** — **100% Sentencias, 100% Ramas, 100% Funciones, 100% Líneas** en todos los módulos de `src/`.
- **Prueba de estrés local en `release/1.1.0` (`npm run test:stress`):** 50.000 ops de *Value Objects* en **29,13 ms** (~1.716.626 ops/s) y 20.000 ops de seguridad en **66,68 ms** (~299.947 ops/s), variación heap `+4,14 MB`, **0 errores**.
- **SonarQube Cloud en PR #16 ([Run #48558299593](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48558299593)):** Quality Gate **`PASSED`**, **100,0% Coverage on New Code**, **0 New Issues**, **0 Security Hotspots**, **0,0% Duplication on New Code** (calificaciones `A / A / A`).

![Ejecución consolidada en verde de release/1.1.0 con 100% de cobertura y 8/8 aceptación](evidencias-eft-francisco/04-cobertura/01-release-1-1-0-pipeline-verde.png)

![Quality Gate Passed de SonarQube Cloud en PR #16](evidencias-eft-francisco/05-sonarqube/01-sonarcloud-quality-gate-pr16.png)

### E. Release y Semantic Versioning
- **Esquema de ramas demostrado:** `master` (histórica EA2 intacta), `main` (producción protegida), `develop` (integración protegida), `feature/eft-javier-ci-cd` (PR #11), `feature/eft-francisco-number` (PR #13), `hotfix/1.0.1` (PR #14 y #15) y `release/1.1.0` (PR #16).
- **Secuencia SemVer aplicada:** `1.0.0` (base) → `1.0.1` (**PATCH**: corrección retrocompatible de `DateValueObject`) → `1.1.0` (**MINOR**: adición retrocompatible de `NumberValueObject.isDifferentThan` + consolidación EFT en commit [`3445bea`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commit/3445bea98551b9bd7f78a9d87458ce266ea37c6f)).
- **Pull Request de consolidación y tags definitivos:** [PR #16 (`release/1.1.0 → main`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16) aprobado independientemente por Javier (`warawara-wiwi`) y fusionado mediante *Create a merge commit* en `main` (`2e091605b7e0591460306e40486d7203621f3aec`), desplegado tras Approval Gate por `frflefil` en [Run #49168250711](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711) y etiquetado con los tags anotados [**`v1.0.1`**](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.0.1) (`7deb716`) y [**`v1.1.0`**](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.1.0) (`2e09160`).

![Todas las ramas GitFlow del repositorio con estado de checks en verde](evidencias-eft-francisco/06-release/01-ramas-gitflow-completas.png)

![Pull Request #16 release/1.1.0 hacia main](evidencias-eft-francisco/06-release/02-pr16-release-1-1-0.png)

![Vista consolidada de Pull Requests de la EFT con todos los checks aprobados](evidencias-eft-francisco/06-release/03-pull-requests-eft.png)

### F. Despliegue Controlado, Approval Gate y Docker Hub
- **Controles automáticos previos al despliegue:** Docker Build multi-stage + 59/59 pruebas + Coverage Gate (100%) + Acceptance Testing (8/8 en contenedor `production`) + Docker Scout (0 CVEs críticas) + SonarQube Cloud Quality Gate (`OK`) + Snyk (SAST + SCA) + GHAS (CodeQL, Dependency Review, Gitleaks).
- **Publicaciones verificadas en entorno `development`:** `sha-878774c` (`#48441555148`), `sha-395d6bc` (`#49166397126`) y `develop` / `sha-05850c3` (`#49167351828`, digest `sha256:1a1f60d6254b...`), sin alterar nunca `latest`.
- **Despliegue productivo definitivo (`v1.1.0`) y trazabilidad Docker Hub:** tras el merge de [PR #16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16) en `main` (`2e09160`), [Run #49168250711](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711) superó los 6 controles automáticos, pausó el entorno `production` en `Waiting` y fue aprobado independientemente por `frflefil`, publicando en Docker Hub `fflefil/auy1102-pipeline:latest` y `fflefil/auy1102-pipeline:sha-2e09160` con el mismo digest **`sha256:563b26f50c33691e4d19af1653ae72d708d02d8a244bef1a3a2d5067b15294b2`**.

![Tags finales verificados en Docker Hub (latest + sha-2e09160 y develop + sha-05850c3)](evidencias-eft-javier/09-cierre-final/09-dockerhub-tags-finales.png)

![Approval Gate en vivo pausado esperando aprobación independiente en entorno production](evidencias-eft-francisco/07-aprobaciones/01-approval-gate-pendiente.png)

![Despliegue simulado en producción aprobado por frflefil y completado en verde (Run #49160916909)](evidencias-eft-francisco/07-aprobaciones/02-despliegue-produccion-aprobado.png)

![Tags publicados en Docker Hub tras push a develop con digest d6cf525059f5](evidencias-eft-francisco/08-despliegue/01-dockerhub-tags-develop.png)

![Tags productivos latest y sha-5102945 publicados en Docker Hub tras aprobación en production (digest 8ca56ca5a3b5)](evidencias-eft-francisco/08-despliegue/02-dockerhub-tags-production-latest.png)

---

## 15. Contribuciones por Integrante

### Contribuciones de Javier Caro (`warawara-wiwi` — Etapa 1 + Cierre e Integración Definitiva)

- Auditoría integral del repositorio, preservación de EA2/EA3 y etiqueta histórica `ea3-final`.
- Evolución incremental de [`.github/workflows/ci-cd-ep3.yml`](.github/workflows/ci-cd-ep3.yml): disparadores (`PR/push` a `develop` y `main`), eliminación de `latest` desde PRs, resguardo contra forks, retención de artefactos y preservación de reportes ante fallos.
- Activación y demostración real de fallo del **Coverage Gate 80%** (`#48178995017`), corrección de pruebas inestables (*flaky tests*) y superación del umbral (**81,81%** sentencias / **80,95%** líneas / **87,50%** ramas / **88,37%** funciones en `#48179728193`).
- Implementación de pruebas de integración, suite de **Acceptance Testing** dentro del contenedor de producción (`#48180481417`, `#48181616546`), prueba negativa controlada (`#48180966265`) y benchmark de estrés local.
- Higiene de `.dockerignore` y `sonar-project.properties`, validación de Docker Scout, GHAS y Repository Secrets.
- Configuración administrativa real de GitHub Environments (`production` con revisores `warawara-wiwi` + `frflefil`, `prevent_self_review: true`, `can_admins_bypass: false`; `development` en `develop`) y Branch Protection Rules en `main` y `develop`.
- Revisión técnica independiente, aprobación y merge (*Create a merge commit*) de [PR #12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12), [PR #14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14), [PR #13](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13), [PR #15](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15) y [PR #16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16), creación y publicación de los tags anotados **`v1.0.1`** y **`v1.1.0`**, cierre documental de `EVALUACION_EFT.md` y 33 evidencias en `evidencias-eft-javier/` (18 base + 15 de cierre en `09-cierre-final/`).

![Pull Request #11 con 9 checks exitosos y bloqueo por revisión requerida](evidencias-eft-javier/02-pipeline/01-pr11-checks-aprobados.png)

### Contribuciones de Francisco Flefil (`frflefil` — Etapa 2 + Aprobaciones Productivas)

- Revisión técnica independiente, aprobación y merge mediante *merge commit* del [PR #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) (`878774c`) + verificación de `push` a `develop` ([Run #48441555148](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441555148)) y publicación `develop` / `sha-878774c` en Docker Hub (`d6cf525059f5`).
- Apertura y validación completa de [PR #12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12) (`develop → main`, [Run #48441746109](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441746109)) para establecer la base EFT segura en `main`.
- Implementación de `NumberValueObject.isDifferentThan` con ciclo completo **TDD** en `feature/eft-francisco-number` ([PR #13](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13)): etapa RED (`9b0a5b1`, fallo `#48441928810`), etapa GREEN (`6144948`, éxito `#48442444309`), revisión REFACTOR y extensión `AC-03` (`2d0d84b`, éxito `#48442895128`).
- Corrección del defecto real en `DateValueObject.checkDateIsValue` mediante `hotfix/1.0.1` ([PR #14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14) y [PR #15](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15)): reproducción en CI (`33b152f`, fallo `#48555913498`), corrección mínima (`29ccb72`), suite de regresión + `AC-08` (`c315da8`), versión PATCH `1.0.1` (`e96c447`) y validación 100% en verde ([Run #48557147237](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48557147237)).
- Preparación y validación de `release/1.1.0` ([PR #16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16), `3445bea`, [Run #48558299593](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48558299593)): versión MINOR `1.1.0`, **100% cobertura global** (17 suites, 59/59 pruebas), **8/8 aceptación en contenedor**, **SonarCloud Quality Gate OK (100% new coverage)** y 18 evidencias auténticas en `evidencias-eft-francisco/`.
- Aprobaciones independientes en vivo del **Approval Gate (`production`)** en los tres despliegues productivos sobre `main`: PR #12 (`5102945`, `#49160916909`), hotfix `v1.0.1` (`7deb716`, `#49164007226`) y release definitiva `v1.1.0` (`2e09160`, `#49168250711`).

### Resumen de Pull Requests Integrados en el EFT

| PR | Origen | Destino | Autor | Revisor independiente | Merge SHA | Método | Estado |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- | :---: |
| [#11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) | `feature/eft-javier-ci-cd` | `develop` | `warawara-wiwi` | `frflefil` | `878774c` | Merge commit | **MERGED** ✅ |
| [#12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12) | `develop` | `main` | `frflefil` | `warawara-wiwi` | `5102945` | Merge commit | **MERGED** ✅ |
| [#14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14) | `hotfix/1.0.1` | `main` | `frflefil` | `warawara-wiwi` | `7deb716` | Merge commit | **MERGED (`v1.0.1`)** ✅ |
| [#13](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13) | `feature/eft-francisco-number` | `develop` | `frflefil` | `warawara-wiwi` | `395d6bc` | Merge commit | **MERGED** ✅ |
| [#15](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15) | `hotfix/1.0.1` | `develop` | `frflefil` | `warawara-wiwi` | `05850c3` | Merge commit | **MERGED** ✅ |
| [#16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16) | `release/1.1.0` | `main` | `frflefil` | `warawara-wiwi` | `2e09160` | Merge commit | **MERGED (`v1.1.0`)** ✅ |

![Pull Requests del EFT cerrados e integrados](evidencias-eft-javier/09-cierre-final/15-prs-cerrados-finales.png)

![PR #16 release/1.1.0 fusionado en main mediante Create a merge commit](evidencias-eft-javier/09-cierre-final/05-pr16-merged.png)

![Configuración final de protección de ramas en main y develop](evidencias-eft-javier/09-cierre-final/14-proteccion-ramas-final.png)

---

## 16. Matriz de Cumplimiento de la Pauta Oficial

| Requisito oficial | Estado real | Referencia / Observación |
| :--- | :--- | :--- |
| Repositorio público del semestre y fork del docente | **CUMPLIDO Y VERIFICADO** | [caro-flefil-grupo9/AUY1102-EA2](https://github.com/caro-flefil-grupo9/AUY1102-EA2) (fork de `AUY1102-Pipeline`). |
| Ramas `main`, `develop`, `feature`, `release`, `hotfix` (+ `master` intacta) | **CUMPLIDO Y VERIFICADO** | Todas activas y verificadas en CI (`feature/eft-javier-ci-cd`, `feature/eft-francisco-number`, `hotfix/1.0.1`, `release/1.1.0`); `master` intacta en `ff769832`. |
| Pull Requests y protección de ramas | **CUMPLIDO Y VERIFICADO** | PR #11–#16 revisados independientemente y fusionados vía *Create a merge commit*; `enforce_admins: true` activo en `main` y `develop`. |
| Nueva funcionalidad (`isDifferentThan`) mediante TDD | **CUMPLIDO Y VERIFICADO** | Ciclo RED (`#48441928810`) → GREEN (`#48442444309`) → Aceptación (`#48442895128`) integrado en `develop` (PR #13, `395d6bc`) y `main` (PR #16, `2e09160`). |
| Corrección de defecto (`DateValueObject`) vía hotfix + regresión | **CUMPLIDO Y VERIFICADO** | Reproducción (`#48555913498`) → Fix + Regresión + `1.0.1` (`#48557147237`) integrado en `main` (PR #14, `7deb716`, tag `v1.0.1`) y `develop` (PR #15, `05850c3`). |
| Release y Semantic Versioning (`1.0.0 → 1.0.1 → 1.1.0`) | **CUMPLIDO Y VERIFICADO** | PR #16 fusionado en `main` (`2e09160`, Run `#49168250711`); tags anotados [`v1.0.1`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.0.1) y [`v1.1.0`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.1.0) publicados. |
| Dockerfile multi-stage + compilación + pruebas dentro de Docker | **CUMPLIDO Y VERIFICADO** | [`Dockerfile`](Dockerfile) + [Job `151252726808`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151252726808) (release `v1.1.0` en `main`). |
| Coverage Gate (80%) con fallo real y superación | **CUMPLIDO Y VERIFICADO** | Fallo `#48178995017` (70,96%) → Javier `#48179728193` (81,81%) → Definitivo `#49168250711` (**100%** en las 4 métricas, 17 suites, 59/59 pruebas). |
| Pruebas de integración, aceptación (`Acceptance Testing`) y estrés | **CUMPLIDO Y VERIFICADO** | 8/8 checks en contenedor (`#49168250711`) + negativa controlada (`#48180966265`) + estrés local (`0` errores). |
| Disparadores `push` a `develop` y `PR`/`push` a `main` | **CUMPLIDO Y VERIFICADO** | `push` a `develop` (`#48441555148`, `#49166397126`, `#49167351828`); `PR`/`push` a `main` (`#49160916909`, `#49164007226`, `#49168250711`). |
| SonarQube Cloud + Quality Gate | **CUMPLIDO Y VERIFICADO** | Quality Gate `OK` en `main` (`2e09160`) con `100.0%` cobertura, `0` bugs, `0` vulnerabilidades, `0` code smells y `0` hotspots. |
| GitHub Advanced Security (Deps, Secretos, Push Protection, CodeQL) | **CUMPLIDO Y VERIFICADO** | [`ghas-security.yml`](.github/workflows/ghas-security.yml) (`workflow_call`) + `Settings → Advanced Security` (`0` alertas CodeQL/Secretos; `79` alertas Dependabot heredadas documentadas). |
| Snyk (SAST + SCA), Docker Scout y Repository Secrets | **CUMPLIDO Y VERIFICADO** | Todos aprobados en PR #12–#16 y push `v1.1.0` (`#49168250711`, 0 CVEs críticas en Scout; 4 secrets verificados por nombre). |
| GitHub Environments y Approval Gate | **CUMPLIDO Y VERIFICADO** | Demostrado en vivo 3 veces (`#49160916909`, `#49164007226`, `#49168250711`): `Waiting` tras merge de `warawara-wiwi` y aprobación independiente por `frflefil`. |
| Producción simulada y publicación estable en Docker Hub | **CUMPLIDO Y VERIFICADO** | `development` (`develop`, `sha-05850c3`, `sha256:1a1f60d6...`) y `production` simulada definitiva ([Job `151253596187`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151253596187) → `latest` y `sha-2e09160`, digest `sha256:563b26f50c33...`). |
| Participación de ambos integrantes, commits, errores, documentación y evidencias | **CUMPLIDO Y VERIFICADO** | Historial progresivo de `warawara-wiwi` y `frflefil`, `EVALUACION_EFT.md`, 33 capturas en `evidencias-eft-javier/` + 18 capturas en `evidencias-eft-francisco/`. |

---

## Guía de demostración y accesos directos

Orden sugerido para exponer directamente desde GitHub (sin PowerPoint ni Word):

1. **Repositorio e integrantes:** [caro-flefil-grupo9/AUY1102-EA2](https://github.com/caro-flefil-grupo9/AUY1102-EA2) (fork de [AUY1102-Pipeline](https://github.com/Fundacion-Instituto-Profesional-Duoc-UC/AUY1102-Pipeline)) — `warawara-wiwi` (Javier Caro) y `frflefil` (Francisco Flefil).
2. **Antecedentes EA2 y EA3 preservados:** rama [`master`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/tree/master), [`EVALUACION_EA2.md`](EVALUACION_EA2.md), [`EVALUACION_EA3.md`](EVALUACION_EA3.md) y tag [`ea3-final`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/ea3-final).
3. **Estrategia de ramas:** [Ramas del repositorio](https://github.com/caro-flefil-grupo9/AUY1102-EA2/branches) y [Reglas de protección (`main` y `develop`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/branches).
4. **Historial de commits progresivos:** [Commits en `main`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/commits/main) · [PR #11](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/11) · [PR #12](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/12) · [PR #13](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13) · [PR #14](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14) · [PR #15](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15) · [PR #16](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16).
5. **Feature y TDD (`isDifferentThan`):** [PR #13 (merged `395d6bc`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/13) · [RED fallido (`#48441928810`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48441928810) · [GREEN exitoso (`#48442444309`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48442444309) · [Aceptación (`#48442895128`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48442895128).
6. **Hotfix y pruebas de regresión (`DateValueObject`):** [PR #14 (`→ main`, `7deb716`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/14) · [PR #15 (`→ develop`, `05850c3`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/15) · [Reproducción fallida (`#48555913498`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48555913498) · [Despliegue `v1.0.1` (`#49164007226`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49164007226).
7. **Semantic Versioning y Tags:** [PR #16 (`→ main`, `2e09160`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pull/16) · [Tag `v1.0.1`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.0.1) · [Tag `v1.1.0`](https://github.com/caro-flefil-grupo9/AUY1102-EA2/releases/tag/v1.1.0) · [Todos los tags](https://github.com/caro-flefil-grupo9/AUY1102-EA2/tags) · [`package.json` (`1.1.0`)](package.json).
8. **Dockerfile multi-stage e higiene:** [`Dockerfile`](Dockerfile) y [`.dockerignore`](.dockerignore).
9. **Pipeline CI/CD y workflow reutilizable:** [`.github/workflows/ci-cd-ep3.yml`](.github/workflows/ci-cd-ep3.yml) y [`.github/workflows/ghas-security.yml`](.github/workflows/ghas-security.yml).
10. **Fallos reales y correcciones:** [Sección 13 (Tabla centralizada)](#13-registro-centralizado-de-errores-diagnósticos-y-correcciones) — Coverage Gate (`#48178995017`), prueba negativa de aceptación (`#48180966265`), TDD RED (`#48441928810`), defecto `DateValueObject` (`#48555913498`), SonarCloud 502 (`#48557147237`) y Docker Scout 403 (`#49166397126`).
11. **Coverage Gate (80% → 100%):** [`jest.config.js`](jest.config.js) · [Fallo (`#48178995017`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/48178995017) · [Definitivo 100% en `main` (`#49168250711`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711).
12. **SonarQube Cloud:** [Proyecto SonarQube Cloud (`main` OK, 100% cobertura, 0 hallazgos)](https://sonarcloud.io/project/overview?id=caro-flefil-grupo9_AUY1102-EA2).
13. **GitHub Advanced Security:** [Security Overview](https://github.com/caro-flefil-grupo9/AUY1102-EA2/security) · [Settings → Advanced Security](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/security_analysis).
14. **Repository Secrets (solo nombres):** [Settings → Secrets → Actions](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/secrets/actions).
15. **Snyk y Docker Scout:** [Snyk en `v1.1.0` (`151252727109`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151252727109) · [Docker Scout en `v1.1.0` (`151253328122`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151253328122).
16. **Pruebas de aceptación (`AC-01`..`AC-08`):** [`test/acceptance/acceptance.cjs`](test/acceptance/acceptance.cjs) · [Job Acceptance en `v1.1.0` (`151253328046`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151253328046).
17. **Approval Gate (`production`):** [Settings → Environments](https://github.com/caro-flefil-grupo9/AUY1102-EA2/settings/environments) · [Run #49168250711 (aprobación definitiva `v1.1.0` por `frflefil`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711).
18. **Despliegue simulado y `push` a `develop`/`main`:** [Run #49167351828 (`develop` `05850c3`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49167351828) · [Job `151253596187` (`production` simulada `v1.1.0` en `main`)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711/job/151253596187).
19. **Docker Hub:** [fflefil/auy1102-pipeline (tags)](https://hub.docker.com/r/fflefil/auy1102-pipeline/tags) (`latest` + `sha-2e09160` digest `sha256:563b26f50c33...`, `develop` + `sha-05850c3` digest `sha256:1a1f60d6254b...`).
20. **Resultados finales:** [Run #49168250711 (`v1.1.0`, 100% verde)](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions/runs/49168250711) · [Todos los Pull Requests](https://github.com/caro-flefil-grupo9/AUY1102-EA2/pulls) · [GitHub Actions](https://github.com/caro-flefil-grupo9/AUY1102-EA2/actions).

---

## Conclusiones

El Examen Final Transversal de **AUY1102** demostró de forma trazable y verificable el ciclo de vida completo del software en equipo: gobernanza GitFlow con revisiones cruzadas obligatorias (`warawara-wiwi` ↔ `frflefil`), desarrollo guiado por pruebas (**TDD** en `NumberValueObject.isDifferentThan`), corrección controlada de un defecto real con pruebas de regresión (**hotfix `v1.0.1`** en `DateValueObject`), calidad estática y cobertura al **100%** (Coverage Gate 80% + SonarQube Cloud `OK` en `main`), controles DevSecOps en múltiples capas (Docker Scout, Snyk, CodeQL, Gitleaks, Dependency Review) y despliegue simulado en contenedor endurecido gobernado por **Approval Gate** humano en el entorno `production` (`v1.1.0`). Todo el historial —incluyendo errores reales, pruebas negativas controladas e incidencias externas transitorias— permanece auditado y reproducible directamente en GitHub y Docker Hub.
