import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const name = String(data.name || data.clientName || 'Anonymous Client').trim().slice(0, 120);
    const email = String(data.email || data.clientEmail || '').trim().slice(0, 160);
    const phone = String(data.phone || data.clientPhone || '').trim().slice(0, 40);
    const timeline = String(data.timeline || 'Standard (3-6 Weeks)').trim().slice(0, 80);
    const apps = Array.isArray(data.apps || data.selectedApps)
      ? (data.apps || data.selectedApps).map((v: unknown) => String(v).trim()).filter(Boolean)
      : [];
    const scopes = Array.isArray(data.scopes)
      ? data.scopes.map((v: unknown) => String(v).trim()).filter(Boolean)
      : [];
    const description = String(data.description || '').trim().slice(0, 4000);
    const specText = String(data.specText || '').trim().slice(0, 8000);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'A valid email address is required to submit a project inquiry.' },
        { status: 400 }
      );
    }

    let savedToDatabase = false;
    let orderId: string | null = null;
    const supabase = createClient();

    if (supabase) {
      // Derive authenticated user on the server; never trust client-supplied user_id
      const { data: claimsData } = await supabase.auth.getClaims();
      const userId = claimsData?.claims?.sub ?? null;

      const insertPayload = {
        user_id: userId,
        client_name: name,
        client_email: email,
        client_phone: phone,
        timeline,
        selected_apps: apps,
        scopes,
        description,
        spec_text: specText,
        status: 'submitted',
      };

      if (userId) {
        const { data: inserted, error: insertError } = await supabase
          .from('orders')
          .insert(insertPayload)
          .select('id')
          .single();

        if (insertError) {
          console.error('Supabase authenticated order insert error:', insertError.message);
        } else {
          savedToDatabase = true;
          orderId = inserted?.id ?? null;
        }
      } else {
        // Guest inquiry: anon has INSERT-only policy (no SELECT policy), so do not chain .select()
        const { error: insertError } = await supabase
          .from('orders')
          .insert(insertPayload);

        if (insertError) {
          console.error('Supabase guest order insert error:', insertError.message);
        } else {
          savedToDatabase = true;
        }
      }
    }

    return NextResponse.json({
      success: true,
      savedToDatabase,
      orderId,
      message: savedToDatabase
        ? 'Your project inquiry has been saved to our engineering database.'
        : 'Your project inquiry has been compiled. Add Supabase environment variables to persist inquiries in Postgres.',
      receivedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error handling order inquiry:', error);
    return NextResponse.json(
      { error: 'Failed to process inquiry. Please email thyagaraja1983@gmail.com directly.' },
      { status: 500 }
    );
  }
}
