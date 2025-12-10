import { NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET all schools
export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM schools ORDER BY created_at DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch schools' },
      { status: 500 }
    );
  }
}

// POST new school
export async function POST(request) {
  try {
    const { name, address, city, state, contact, email_id, image } = await request.json();

    const [result] = await pool.query(
      'INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, address, city, state, contact, email_id, image]
    );

    return NextResponse.json({
      success: true,
      data: { id: result.insertId, name, address, city, state, contact, email_id, image }
    });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add school' },
      { status: 500 }
    );
  }
}