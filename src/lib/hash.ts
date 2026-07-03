// 방명록 비밀번호를 평문으로 저장하지 않기 위한 간단한 클라이언트 해시.
// (완전한 보안 인증이 아닌, 최소한의 노출 방지를 위한 용도입니다.)
export async function sha256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}
