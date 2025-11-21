import { neon } from "@neondatabase/serverless"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 })
    }

    const sql = neon(process.env.DATABASE_URL!)

    const result = await sql.query(
      `INSERT INTO contact_messages (name, email, subject, message) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, created_at`,
      [name, email, subject, message],
    )

    return NextResponse.json(
      {
        success: true,
        message: "Message reçu ! Nous vous répondrons bientôt.",
        id: result[0].id,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Erreur lors de l'insertion du message:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
