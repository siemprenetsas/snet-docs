import { isLangfuseEnabled, maskPersonalData } from '@/lib/langfuse';
import type { DocsProduct } from '@/lib/docs-search';

/** Datos que el cliente envía en el body de /api/chat solo para la traza. */
export interface ChatTelemetryBody {
  sessionId?: string;
}

export type ChatOutcome =
  | 'respondida'
  | 'sin_guias'
  | 'fuera_de_ambito'
  | 'remitida_sinai'
  | 'saludo'
  | 'no_disponible';

export interface ChatTrace {
  /** Registra las guías que devolvió la herramienta `search`. */
  addGuides(guides: { title: string; url: string }[]): void;
  /** Marca que hubo que generar la respuesta por segunda vez. */
  markRetry(): void;
  /** Cierra la traza con la respuesta enviada al usuario. */
  finish(answer: string, outcome: ChatOutcome, error?: unknown): void;
}

interface ChatTraceContext {
  telemetry: ChatTelemetryBody;
  question: string;
  product: DocsProduct | null;
  location: string | null;
  model: string;
}

/** Inicio de las respuestas fijas del asistente (deben coincidir con route.ts). */
export const OUT_OF_SCOPE_PREFIX = 'Lo siento, solo puedo atender consultas relacionadas';
export const SINAI_REFERRAL_PREFIX = 'Las consultas sobre SINAI se atienden';

const noopTrace: ChatTrace = {
  addGuides() {},
  markRetry() {},
  finish() {},
};

/** Valida lo que llega del cliente: nada de esto se usa para responder. */
export function readTelemetryBody(body: unknown): ChatTelemetryBody {
  if (!body || typeof body !== 'object') return {};
  const raw = body as Record<string, unknown>;

  const sessionId = typeof raw.sessionId === 'string' && /^[\w-]{8,64}$/.test(raw.sessionId)
    ? raw.sessionId
    : undefined;

  return { sessionId };
}

/** Clasifica una respuesta del asistente para poder filtrarla en Langfuse. */
export function getChatOutcome(answer: string, guideCount: number): ChatOutcome {
  const text = answer.replace(/^[«"“\s]+/, '');
  if (text.startsWith(OUT_OF_SCOPE_PREFIX)) return 'fuera_de_ambito';
  if (text.startsWith(SINAI_REFERRAL_PREFIX)) return 'remitida_sinai';
  return guideCount === 0 ? 'sin_guias' : 'respondida';
}

/**
 * Ejecuta `fn` dentro de una traza de Langfuse. La traza agrupa la pregunta,
 * los pasos del modelo, las búsquedas y la respuesta. Sin credenciales de
 * Langfuse se ejecuta `fn` sin trazar.
 */
export async function withChatTrace<T>(
  context: ChatTraceContext,
  fn: (trace: ChatTrace) => Promise<T>,
): Promise<T> {
  if (!isLangfuseEnabled()) return fn(noopTrace);

  const { propagateAttributes, startActiveObservation } = await import('@langfuse/tracing');
  const { telemetry, product, location } = context;

  return propagateAttributes(
    {
      traceName: 'asistente-siemprenet',
      sessionId: telemetry.sessionId,
      tags: ['siemprenet-docs', 'sitio-ayuda', ...(product ? [product] : [])],
      metadata: {
        ...(product && { producto: product }),
        ...(location && { pagina: location.slice(0, 190) }),
      },
    },
    () => startActiveObservation('consulta', async (span) => {
      const guides = new Map<string, string>();
      let retried = false;

      span.update({
        input: maskPersonalData(context.question),
        metadata: { modelo: context.model },
      });

      return fn({
        addGuides(found) {
          for (const guide of found) guides.set(guide.url, guide.title);
        },
        markRetry() {
          retried = true;
        },
        finish(answer, outcome, error) {
          span.update({
            output: maskPersonalData(answer),
            metadata: {
              resultado: outcome,
              reintento: retried,
              guias: [...guides].map(([url, title]) => ({ title, url })),
            },
            ...(outcome === 'no_disponible' && {
              level: 'ERROR' as const,
              statusMessage: error instanceof Error ? error.message : String(error ?? 'Sin respuesta'),
            }),
            ...((outcome === 'sin_guias' || outcome === 'fuera_de_ambito') && {
              level: 'WARNING' as const,
              statusMessage: outcome === 'sin_guias' ? 'Sin guías pertinentes' : 'Consulta fuera de ámbito',
            }),
          });
        },
      });
    }),
  );
}
