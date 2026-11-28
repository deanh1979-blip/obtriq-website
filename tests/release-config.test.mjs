import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
const candidate = {
  OBTRIQ_RELEASE_ENV:'production', OBTRIQ_LEGAL_SELLER:'Synthetic release-gate test only',
  OBTRIQ_LEGAL_ADDRESS:'Synthetic release-gate test only', OBTRIQ_LEGAL_APPROVED:'true',
  OBTRIQ_IDENTITY_PUBLICATION_APPROVED:'true', OBTRIQ_OPERATOR_IDENTITY_VERSION:'synthetic-identity-v1', OBTRIQ_OPERATOR_ENTITY:'sole_trader',
  OBTRIQ_COMMERCIAL_ACCEPTED:'true', OBTRIQ_AGREEMENT_VERSION:'release-test-v1',
  OBTRIQ_AGREEMENT_SHA256:'a'.repeat(64), NEXT_PUBLIC_SITE_URL:'https://www.obtriq.com',
  NEXT_PUBLIC_SUPABASE_URL:'https://synthetic-release-test.supabase.co',
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_release_gate_test_only',
  OBTRIQ_API_URL:'https://api.obtriq.example', OBTRIQ_DESKTOP_DOWNLOAD_URL:'https://downloads.obtriq.example/release',
  OBTRIQ_DESKTOP_DOWNLOAD_MODE:'public-installer', OBTRIQ_DESKTOP_PUBLIC_INSTALLER_APPROVED:'true',
};
// Import configuration only: never build, connect to providers or publish these invented test values.
function load(changes={}) {
  return spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e','await import("./next.config.ts")'],{
    cwd:process.cwd(),encoding:'utf8',env:{SystemRoot:process.env.SystemRoot,PATH:process.env.PATH,...candidate,...changes},
  });
}
test('release configuration imports only when all explicit gates are present',()=>assert.equal(load().status,0));
test('missing legal identity, approval or pinned agreement prevents a production release',()=>{
  for(const key of ['OBTRIQ_LEGAL_SELLER','OBTRIQ_LEGAL_ADDRESS','OBTRIQ_LEGAL_APPROVED','OBTRIQ_IDENTITY_PUBLICATION_APPROVED','OBTRIQ_OPERATOR_IDENTITY_VERSION','OBTRIQ_OPERATOR_ENTITY','OBTRIQ_COMMERCIAL_ACCEPTED','OBTRIQ_AGREEMENT_VERSION','OBTRIQ_AGREEMENT_SHA256'])
    assert.notEqual(load({[key]:''}).status,0,key);
});

test('a limited company cannot be released without its company number',()=>{
  assert.notEqual(load({OBTRIQ_OPERATOR_ENTITY:'limited_company'}).status,0);
  assert.equal(load({OBTRIQ_OPERATOR_ENTITY:'limited_company',OBTRIQ_COMPANY_NUMBER:'SYNTHETIC-ONLY'}).status,0);
});
test('synthetic mode and loopback providers cannot enter a production release',()=>{
  assert.notEqual(load({NEXT_PUBLIC_PREVIEW_MODE:'synthetic'}).status,0);
  for(const key of ['NEXT_PUBLIC_SITE_URL','NEXT_PUBLIC_SUPABASE_URL','OBTRIQ_API_URL','OBTRIQ_DESKTOP_DOWNLOAD_URL'])
    for(const value of ['http://127.0.0.1:4319','https://localhost/','https://test.invalid/','https://user:pass@example.com/'])
      assert.notEqual(load({[key]:value}).status,0,`${key}: ${value}`);
});
test('privileged Supabase credentials cannot be embedded in the browser configuration',()=>{
  assert.notEqual(load({NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_secret_synthetic_forbidden_key'}).status,0);
  const payload=Buffer.from(JSON.stringify({role:'service_role'})).toString('base64url');
  assert.notEqual(load({NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:`header.${payload}.synthetic-signature`}).status,0);
});
test('private storage release needs reviewed RLS and safe fixed object but no static URL',()=>{
 const privateMode={OBTRIQ_DESKTOP_DOWNLOAD_MODE:'private-storage',OBTRIQ_DESKTOP_DOWNLOAD_URL:'',NEXT_PUBLIC_SUPABASE_URL:'https://abcdefghijklmnopqrst.supabase.co',OBTRIQ_DESKTOP_STORAGE_RLS_QUALIFIED:'true',OBTRIQ_DESKTOP_STORAGE_BUCKET:'installers',OBTRIQ_DESKTOP_STORAGE_PATH:'windows/Obtriq.exe'};
 assert.equal(load(privateMode).status,0);
 for(const changes of [{OBTRIQ_DESKTOP_STORAGE_RLS_QUALIFIED:''},{OBTRIQ_DESKTOP_STORAGE_BUCKET:''},{OBTRIQ_DESKTOP_STORAGE_PATH:'../secret'},{NEXT_PUBLIC_SUPABASE_URL:'https://attacker.example'}])assert.notEqual(load({...privateMode,...changes}).status,0);
});
test('public production installer requires approval and no credential or token URL',()=>{
 for(const changes of [{OBTRIQ_DESKTOP_DOWNLOAD_MODE:''},{OBTRIQ_DESKTOP_PUBLIC_INSTALLER_APPROVED:''},{OBTRIQ_DESKTOP_DOWNLOAD_URL:'https://downloads.example/installer?token=secret'},{OBTRIQ_DESKTOP_DOWNLOAD_URL:'https://downloads.example/installer#secret'}])assert.notEqual(load(changes).status,0);
});
