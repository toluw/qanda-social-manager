import { APP_NAME, APP_DESCRIPTION } from '@gitroom/frontend/branding';
export const dynamic = 'force-dynamic';
import { Register } from '@gitroom/frontend/components/auth/register';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
export const metadata: Metadata = {
  title: `Login | ${APP_NAME}`,
  description: APP_DESCRIPTION,
};
export default async function Auth(params: {
  searchParams: Promise<{ provider?: string; code?: string }>;
}) {
  const searchParams = await params?.searchParams;
  if (!searchParams?.provider || !searchParams?.code) {
    redirect('/auth/login');
  }
  return <Register />;
}
