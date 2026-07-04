// Contrato único de retorno das Server Actions (§6 do roadmap): sucesso tipado
// ou erro com mensagem para a UI. Actions ficam finas — validam, delegam para
// `src/lib` (puro) / `src/server` (dados) e devolvem este tipo. Puro: sem infra.
export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string }

export function ok(): ActionResult
export function ok<T>(data: T): ActionResult<T>
export function ok<T>(data?: T): ActionResult<T | undefined> {
  return { ok: true, data }
}

export function err(error: string): ActionResult<never> {
  return { ok: false, error }
}
