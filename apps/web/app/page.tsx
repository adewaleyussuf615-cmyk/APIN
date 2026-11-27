import { cookies } from 'next/headers';
import { Homepage } from '@/components/homepage/Homepage';

export default async function Home() {
  const preferences = await cookies();
  return <Homepage lite={preferences.get('apin-lite')?.value === '1'} />;
}
