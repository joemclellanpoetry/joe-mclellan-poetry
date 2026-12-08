export async function onRequestGet(context) {
  const db = context.env.DB;
  const sql= "SELECT * FROM poems WHERE status = 'published'";
  const result = await db.prepare(sql).all();
  return Response.json(result.results);
}
.
