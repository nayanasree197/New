
import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

export async function POST(request: Request) {
  let client: MongoClient | undefined;

  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      return NextResponse.json(
        { message: 'MongoDB configuration is missing.' },
        { status: 500 }
      );
    }

    const data = await request.json();

    const requiredFields = [
      'name',
      'phone',
      'email',
      'skills',
      'availability',
    ];

    for (const field of requiredFields) {
      if (
        typeof data[field] !== 'string' ||
        !data[field].trim()
      ) {
        return NextResponse.json(
          { message: `Please provide ${field}.` },
          { status: 400 }
        );
      }
    }

    client = new MongoClient(uri);
    await client.connect();

    const database = client.db('AkshayaSevaSamithi');

    await database.collection('volunteers').insertOne({
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      occupation: String(data.occupation ?? '').trim(),
      skills: data.skills.trim(),
      availability: data.availability.trim(),
      message: String(data.message ?? '').trim(),
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: 'Volunteer application saved successfully.' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Volunteer submission failed:', error);

    return NextResponse.json(
      { message: 'Unable to save your application. Please try again.' },
      { status: 500 }
    );
  } finally {
    await client?.close().catch(() => {});
  }
}
