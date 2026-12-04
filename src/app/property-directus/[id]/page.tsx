import { permanentRedirect } from 'next/navigation';

// Keep former catalogue links working through the site's main property view.
export default async function PropertyDirectusPage({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  permanentRedirect('/listing_details_05?id='+encodeURIComponent(id));
}
