import { NextResponse } from 'next/server'

// In-memory storage for demo purposes
// In production, you would use MongoDB here
const contacts: any[] = []

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate required fields
    const { name, email, phone, membership } = body
    if (!name || !email || !phone || !membership) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create contact entry
    const contact = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      membership,
      message: body.message || '',
      createdAt: new Date().toISOString()
    }

    // Store contact (in production, save to MongoDB)
    contacts.push(contact)

    return NextResponse.json(
      { success: true, message: 'Contact form submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return all contacts (for admin purposes)
  return NextResponse.json({ contacts })
}
