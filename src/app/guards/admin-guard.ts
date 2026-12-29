import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Supabase } from '../services/supabase';

export const adminGuard: CanActivateFn = async () => {
  const supabase = inject(Supabase);
  const router = inject(Router);

  // Ask Supabase directly so a page refresh doesn't fail while Auth initializes
  const { data: sessionData } = await supabase.client.auth.getSession();
  const user = sessionData.session?.user;

  if (!user) {
    return router.createUrlTree(['/login']);
  }

  const { data: profile } = await supabase.client
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role === 'admin') {
    return true;
  }

  return router.createUrlTree(['/']);
};
