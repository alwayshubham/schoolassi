import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image');

    // 1️⃣ Check file exists
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // 2️⃣ Check if file is actually a Blob/File
    if (typeof file.arrayBuffer !== 'function') {
      return NextResponse.json(
        { success: false, error: 'Invalid file format. Expected Blob/File.' },
        { status: 400 }
      );
    }

    // 3️⃣ Convert to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 4️⃣ Create unique filename safely
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const originalName = file.name || 'upload.png';
    const filename = `${unique}-${originalName}`;

    // 5️⃣ Ensure directory exists
    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    await mkdir(uploadDir, { recursive: true });

    // 6️⃣ Save file
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    // 7️⃣ Return saved path
    return NextResponse.json({
      success: true,
      filename: `/schoolImages/${filename}`
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to upload image' },
      { status: 500 }
    );
  }
}
