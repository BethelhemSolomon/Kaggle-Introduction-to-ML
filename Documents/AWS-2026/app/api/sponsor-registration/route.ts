import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { company, contact, email, phone, tier, message } = body || {};

    if (!company || !contact || !email || !tier) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'sponsor-registrations.json');

    await fs.mkdir(dataDir, { recursive: true });

    let existing: any[] = [];
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      existing = JSON.parse(raw || '[]');
      if (!Array.isArray(existing)) existing = [];
    } catch (e) {
      existing = [];
    }

    const entry = {
      id: Date.now(),
      company,
      contact,
      email,
      phone: phone || '',
      tier,
      message: message || '',
      createdAt: new Date().toISOString(),
    };

    existing.push(entry);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');

    return NextResponse.json({ success: true, entry }, { status: 201 });
  } catch (err) {
    console.error('Sponsor registration error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
