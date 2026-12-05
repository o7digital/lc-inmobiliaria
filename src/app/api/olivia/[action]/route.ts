import { createOliviaGateway } from "@/lib/olivia/gateway";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const handle = createOliviaGateway(process.env.OLIVIA_GATEWAY_KEY || "");
type Context = { params: Promise<{ action: string }> };
export async function GET(request: Request, context: Context) {
  return handle(request, (await context.params).action);
}
export async function POST(request: Request, context: Context) {
  return handle(request, (await context.params).action);
}
