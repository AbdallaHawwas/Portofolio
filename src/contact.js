export function templateParams(fields) {
  const [name, email, message] = ["name", "email", "message"].map(
    key => String(fields.get(key) ?? "").trim()
  );
  if (!name || !email || !message) return null;
  return { from_name: name, from_email: email, reply_to: email, message };
}
