// First public release: education and product information, independently of commerce.
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const measurementApproved=process.env.VERCEL_ENV==='production'&&process.env.OBTRIQ_AUDIENCE_MEASUREMENT_ENABLED==='true'&&process.env.OBTRIQ_AUDIENCE_MEASUREMENT_APPROVAL==='approved-consent-and-privacy'&&process.env.NEXT_PUBLIC_OBTRIQ_AUDIENCE_MEASUREMENT==='true';
const result=spawnSync(process.execPath,[require.resolve('next/dist/bin/next'),'build'],{
 stdio:'inherit',env:{...process.env,
  OBTRIQ_RELEASE_ENV:process.env.VERCEL_ENV==='preview'?'preview':'production',
  NEXT_PUBLIC_OBTRIQ_SITE_PHASE:'education',NEXT_PUBLIC_SITE_URL:'https://www.obtriq.com',
  NEXT_PUBLIC_PREVIEW_MODE:'',NEXT_PUBLIC_SUPABASE_URL:'',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'',
  NEXT_PUBLIC_OBTRIQ_AUDIENCE_MEASUREMENT:measurementApproved?'true':'false',OBTRIQ_AUDIENCE_MEASUREMENT_ENABLED:measurementApproved?'true':'false',
  OBTRIQ_PROJECT_UPDATES_ACTIVE:process.env.OBTRIQ_PROJECT_UPDATES_ACTIVE==='true'&&!!process.env.OBTRIQ_PROJECT_UPDATES_APPROVAL&&['OBTRIQ_PROJECT_UPDATES_PRIVACY_APPROVED','OBTRIQ_PROJECT_UPDATES_ABUSE_APPROVED','OBTRIQ_PROJECT_UPDATES_FREE_PROVIDER_CONFIRMED'].every(k=>process.env[k]==='true')?'true':'false',NEXT_TELEMETRY_DISABLED:'1',
  OBTRIQ_BUILD_DIR:process.env.VERCEL? '':'.next-public',
 }
});
process.exit(result.status??1);
