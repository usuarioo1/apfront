import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const backendUrl = process.env.API_URL_ANILLOS;
        const res = await fetch(`${backendUrl}/anillos`, {
            cache: 'no-store'
        });

        if (!res.ok) {
            throw new Error(`Backend responded with status: ${res.status}`);
        }

        const data = await res.json();
        return NextResponse.json(data, {
            status: 200,
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
            }
        });
    } catch (error) {
        console.error('Error fetching anillos:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Error al obtener los anillos',
                message: error.message
            },
            { status: 500 }
        );
    }
}
