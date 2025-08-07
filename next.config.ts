// added by create cloudflare to enable calling `getCloudflareContext()` in `next dev`
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
import { format } from 'date-fns';
import { NextConfig } from 'next';

const nextConfig: NextConfig = {};

process.env.NEXT_PUBLIC_BUILD_TIME = format(new Date(), 'yyyy-MM-dd HH:mm');

initOpenNextCloudflareForDev();

export default nextConfig;
