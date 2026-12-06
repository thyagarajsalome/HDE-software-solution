import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardClient, type OrderRecord } from '@/components/DashboardClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createClient();
  if (!supabase) {
    redirect('/login?setup=required');
  }

  // Verify session signature with getClaims() before loading user data
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || !userId) {
    redirect('/login?next=/dashboard');
  }

  const { data: userData } = await supabase.auth.getUser();
  const userEmail =
    userData?.user?.email ||
    (typeof claimsData?.claims?.email === 'string' ? claimsData.claims.email : 'Authenticated Client');

  const { data: ordersData } = await supabase
    .from('orders')
    .select(
      'id, user_id, client_name, client_email, client_phone, timeline, selected_apps, scopes, description, status, created_at'
    )
    .order('created_at', { ascending: false });

  return (
    <DashboardClient
      userId={userId}
      userEmail={userEmail}
      initialOrders={(ordersData as OrderRecord[] | null) ?? []}
    />
  );
}
