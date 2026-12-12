import {redirect} from 'next/navigation';
export default async function Theme({params}:{params:Promise<{day:string}>}){const {day}=await params;redirect(`/episodes/${day}`)}
