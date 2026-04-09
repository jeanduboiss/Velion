# Workflow de desarrollo

## Para features nuevas

1. **Brainstorming** — Antes de crear features, componentes o funcionalidad nueva, explorar intencion, requisitos y diseno. No saltar directo a implementar.
2. **Plan** — Para tareas multi-paso, crear plan detallado con tareas de 2-5 minutos cada una, con paths exactos y pasos de verificacion.
3. **Worktree** — Si la feature necesita aislamiento, crear git worktree.
4. **TDD** — Escribir test que falle (RED), implementar para que pase (GREEN), refactorizar (REFACTOR).
5. **Ejecucion** — Ejecutar plan con checkpoints de revision. Para tareas independientes, despachar subagentes en paralelo.
6. **Verificacion** — Antes de declarar trabajo completo, ejecutar comandos de verificacion y confirmar output. Evidencia antes de afirmaciones.
7. **Integracion** — Decidir como integrar: merge, PR o cleanup.

## Para bugs

1. **Debugging sistematico** — Proceso: observar sintomas → formular hipotesis → verificar con evidencia → corregir causa raiz. No adivinar ni probar cambios aleatorios.
2. **Test primero** — Escribir test que reproduzca el bug antes de corregirlo.
3. **Verificar** — Confirmar que el fix funciona ejecutando los tests.

## Para code review

- Al completar feature o antes de mergear: verificar que el trabajo cumple requisitos.
- Al recibir feedback: rigor tecnico, verificar sugerencias antes de implementar. No acuerdo ciego.

## Para trabajo en paralelo

- Cuando hay 2+ tareas independientes sin dependencias: despachar agentes en paralelo.
- Un agente por tarea del plan, con revision al final.
