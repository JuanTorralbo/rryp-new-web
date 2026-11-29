const utf8 = new TextEncoder();
const base64 = (data: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(data)));
const url64 = (value: string) => value.replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
export const encodeParams = (data: object) => url64(btoa(JSON.stringify(data)));
export async function signatureKey(secret: string, order: string) {
  const aes = await crypto.subtle.importKey("raw", utf8.encode(secret.slice(0,16).padEnd(16,"0")), "AES-CBC", false, ["encrypt"]);
  const key = await crypto.subtle.encrypt({name:"AES-CBC", iv:new Uint8Array(16)}, aes, utf8.encode(order));
  return crypto.subtle.importKey("raw",utf8.encode(base64(key)),{name:"HMAC",hash:"SHA-512"},false,["sign","verify"]);
}
export async function signedForm(secret:string, order:string, params:object) {
  const data = encodeParams(params);
  const key = await signatureKey(secret,order);
  return { Ds_SignatureVersion:"HMAC_SHA512_V2", Ds_MerchantParameters:data,
    Ds_Signature:url64(base64(await crypto.subtle.sign("HMAC",key,utf8.encode(data)))) };
}
