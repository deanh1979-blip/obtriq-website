import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
function config(env={}) {
 return spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e','await import("./next.config.ts")'],{encoding:'utf8',env:{SystemRoot:process.env.SystemRoot,PATH:process.env.PATH,OBTRIQ_RELEASE_ENV:'production',NEXT_PUBLIC_OBTRIQ_SITE_PHASE:'education',NEXT_PUBLIC_SITE_URL:'https://www.obtriq.com',...env}});
}
test('education production build is independent of commercial agreements, auth and billing',()=>assert.equal(config().status,0));
test('education release refuses preview fixtures, foreign origins and embedded authentication',()=>{
 for(const env of [{NEXT_PUBLIC_PREVIEW_MODE:'synthetic'},{NEXT_PUBLIC_SITE_URL:'http://localhost:4320'},{NEXT_PUBLIC_SITE_URL:'https://foreign.example'},{NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_secret_forbidden'},{NEXT_PUBLIC_SUPABASE_URL:'https://example.supabase.co'}])assert.notEqual(config(env).status,0);
});
