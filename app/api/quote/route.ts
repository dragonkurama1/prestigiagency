import { neon } from "@neondatabase/serverless"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, company, service, budget, message } = body

    if (!name || !email || !service) {
      return NextResponse.json({ error: "Nom, email et service sont requis" }, { status: 400 })
    }

    const sql = neon(process.env.DATABASE_URL!)

    const result = await sql.query(
      `INSERT INTO quotes (name, email, phone, company, service, budget, message) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING id, created_at`,
      [name, email, phone || null, company || null, service, budget || null, message || null],
    )

    return NextResponse.json(
      {
        success: true,
        message: "Demande de devis reçue !",
        id: result[0].id,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Erreur lors de l'insertion du devis:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
