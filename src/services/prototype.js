// Contas fictícias e registros de teste duram apenas nesta aba.
import { demoRecords } from "./demo";
import { validateCheckin, validateDiary, validateProfile } from "../domain/wellbeing";

const key = "mindtrack-prototipo-v1";
const state = JSON.parse((import.meta.env.MODE === "prototype" && sessionStorage.getItem(key)) || '{"active":null,"accounts":[]}');
function persist() {
  sessionStorage.setItem(key, JSON.stringify(state));
}
function profile(account) {
  return { id: account.id, name: account.name, email: account.email };
}
function signIn(account) {
  state.active = account.id;
  persist();
  return { user: profile(account) };
}
export function openExample() {
  let example = state.accounts.find(a => a.id === "demo");
  if (!example) {
    example = {
      id: "demo", name: "Visitante", email: "", checkins: demoRecords().slice(0, -1),
      diaries: [{ id: crypto.randomUUID(), title: "Uma pausa no dia", body: "Texto fictício para explorar o diário.", createdAt: new Date().toISOString() }],
    };
    state.accounts.push(example);
  }
  return signIn(example);
}
async function verifier(password, salt) {
  const encoder = new TextEncoder();
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", iterations: 200000, salt: encoder.encode(salt) }, material, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}
export async function prototypeApi(path, method = "GET", body = {}) {
  const account = state.accounts.find(a => a.id === state.active);
  if (path === "session") return { user: account ? profile(account) : null };
  if (path === "auth/logout") {
    state.active = null;
    persist();
    return {};
  }
  if (path === "auth/login" || path === "auth/register") {
    const email = body.email.trim().toLowerCase();
    const existing = state.accounts.find(a => a.email === email);
    if (path === "auth/login") {
      if (!existing?.salt || await verifier(body.password, existing.salt) !== existing.verifier)
        throw new Error("E-mail ou senha de teste incorretos.");
      return signIn(existing);
    }
    const { name } = validateProfile(body);
    if (!/^\S+@\S+\.\S+$/.test(email) || !body.consent || body.password.length < 10 || body.password.length > 128)
      throw new Error("Confira o e-mail, a senha de 10 a 128 caracteres e o aceite.");
    if (existing) throw new Error("Este e-mail já foi cadastrado nesta aba.");
    const salt = crypto.randomUUID();
    const created = { id: crypto.randomUUID(), name, email, salt, verifier: await verifier(body.password, salt), checkins: [], diaries: [] };
    state.accounts.push(created);
    return signIn(created);
  }
  if (!account) throw new Error("Entre em uma conta de teste ou abra a demonstração.");
  if (path === "profile" && method === "PATCH") {
    account.name = validateProfile(body).name;
    return signIn(account);
  }
  if (path === "profile" && method === "DELETE") {
    if (body.confirm !== "EXCLUIR") throw new Error("Digite EXCLUIR para confirmar.");
    state.accounts = state.accounts.filter(a => a.id !== account.id);
    state.active = null;
    persist();
    return {};
  }
  if (path === "export") return { demonstration: true, profile: profile(account), checkins: account.checkins, diaries: account.diaries };
  const [collection, id] = path.split("/");
  if (!["checkins", "diaries"].includes(collection)) throw new Error("Operação indisponível.");
  const records = account[collection];
  if (method === "GET") return { records: [...records] };
  const index = records.findIndex(r => r.id === id);
  if (id && index < 0) throw new Error("Registro não encontrado.");
  if (method === "DELETE") {
    records.splice(index, 1);
    persist();
    return {};
  }
  const data = collection === "checkins" ? validateCheckin(body) : validateDiary(body);
  if (collection === "checkins" && records.some(r => r.date === data.date && r.id !== id))
    throw new Error("Já existe um check-in nessa data. Edite o registro no histórico.");
  const record = { ...(id ? records[index] : { id: crypto.randomUUID(), createdAt: new Date().toISOString() }), ...data };
  if (id) records[index] = record;
  else records.push(record);
  persist();
  return { record };
}
