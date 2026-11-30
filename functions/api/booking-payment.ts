import type { Env } from "./booking";
import { signatureKey } from "../../src/lib/redsys";
const decode = (s:string) => atob(s.replaceAll("-","+").replaceAll("_","/"));
export async function onRequestPost({request,env}:{request:Request;env:Env}) {
  if (!env.BOOKING_DB || !env.REDSYS_SECRET) return new Response(null,{status:503});
  try {
    const form = await request.formData();
    const encoded = String(form.get("Ds_MerchantParameters"));
    const p = JSON.parse(decode(encoded));
    if (form.get("Ds_SignatureVersion") !== "HMAC_SHA512_V2" || !/^\d{4}[a-zA-Z0-9]{8}$/.test(p.Ds_Order)) return new Response(null,{status:400});
    const key = await signatureKey(env.REDSYS_SECRET,p.Ds_Order);
    const sig = Uint8Array.from(decode(String(form.get("Ds_Signature"))),s=>s.charCodeAt(0));
    if (!await crypto.subtle.verify("HMAC",key,sig,new TextEncoder().encode(encoded))) return new Response(null,{status:403});
    if (p.Ds_MerchantCode !== env.REDSYS_MERCHANT || Number(p.Ds_Terminal)!==Number(env.REDSYS_TERMINAL) || p.Ds_Currency!=="978" || p.Ds_TransactionType!=="0") return new Response(null,{status:400});
    if (/^\d{4}$/.test(p.Ds_Response) && Number(p.Ds_Response)<100) {
      const result=await env.BOOKING_DB.prepare("UPDATE booking_payments SET received_at=COALESCE(received_at,unixepoch()) WHERE bank_order=? AND amount_cents=?").bind(p.Ds_Order,Number(p.Ds_Amount)).run();
      if (!result.meta.changes) return new Response(null,{status:400});
    }
    return new Response("OK");
  } catch { return new Response(null,{status:400}); }
}
