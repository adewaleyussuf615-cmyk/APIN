import { cookies } from 'next/headers';
import { Homepage } from '@/components/homepage/Homepage';
import { getSiteContent } from '@/lib/cms';
export default async function Home(){
 const [{home},preferences]=await Promise.all([getSiteContent(),cookies()]);
 if(!home)throw new Error('The homepage must be reviewed and published before enabling CMS mode.');
 return <Homepage lite={preferences.get('apin-lite')?.value==='1'} content={home}/>;
}
