# SIEMPRE.NET Docs

Centro de ayuda de los productos de **SIEMPRE.NET**. La página principal es un catálogo que dirige a las guías de cada producto.

SINAI vive en un dominio independiente (`sinai-docs`). El resto de productos se documentará aquí con Fumadocs, igual que en ese proyecto.

## Desarrollo

```bash
cd web
pnpm install
pnpm dev
```

La app queda en [http://localhost:3000](http://localhost:3000).

## Asistente

El chat (`web/app/api/chat/route.ts`) usa el mismo modelo y proveedor que el asistente de `sinai-docs`: **Vercel AI Gateway** con `zai/glm-5.3-flashx`.

- Solo responde con las guías de este centro de ayuda. Siempre busca en ellas antes de responder y rechaza los temas ajenos con un mensaje fijo.
- Las consultas sobre SINAI se remiten al [centro de ayuda de SINAI](https://ayudasinai.siempre.net.co/). Las excepciones son los productos de aquí que se relacionan con SINAI, por ejemplo ingresar a Chamilo desde SINAI.
- Cada consulta se puede seguir en **Langfuse** (`web/instrumentation.ts`, `web/lib/langfuse.ts` y `web/lib/chat-telemetry.ts`). Antes de enviar, se enmascaran correos y números largos.

Variables de entorno, en `web/.env.local` en local y en el proyecto de Vercel en producción:

| Variable | Uso |
|---|---|
| `AI_GATEWAY_API_KEY` | Solo en local. En Vercel el AI Gateway se autentica solo (OIDC). |
| `AI_GATEWAY_MODEL` | Opcional. Por defecto `zai/glm-5.3-flashx`. |
| `AI_GATEWAY_FALLBACK_MODELS` | Opcional. Modelos de respaldo separados por comas. |
| `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY` | Llaves del proyecto de Langfuse. Si están vacías, Langfuse queda desactivado. |
| `LANGFUSE_BASE_URL` | Región: `https://us.cloud.langfuse.com` (EE. UU.) o `https://cloud.langfuse.com` (UE). |

Al arrancar, el servidor escribe `[langfuse] Activo…` o `[langfuse] Desactivado…`. En Vercel, asigne las variables de Langfuse al entorno **Production** y vuelva a desplegar.
