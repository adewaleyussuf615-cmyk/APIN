const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const cms=path.resolve(__dirname,'..'),root=path.resolve(cms,'../..'),file=path.join(cms,'.env');
const secret=()=>crypto.randomBytes(32).toString('hex');
if(!fs.existsSync(file)){
 const token=secret();
 fs.writeFileSync(file,['DATABASE_CLIENT=postgres','DATABASE_HOST=127.0.0.1','DATABASE_PORT=5433','DATABASE_NAME=apin_cms','DATABASE_USERNAME=apin','DATABASE_PASSWORD='+secret(),'DATABASE_SSL=false','STRAPI_HOST=127.0.0.1','STRAPI_PORT=1337','APP_KEYS='+secret()+','+secret(),'API_TOKEN_SALT='+secret(),'ADMIN_JWT_SECRET='+secret(),'TRANSFER_TOKEN_SALT='+secret(),'JWT_SECRET='+secret(),'ENCRYPTION_KEY='+secret(),'CMS_READ_TOKEN='+token,'APIN_IMPORT_MIGRATION=true','APIN_SEED_PLACEHOLDERS=false'].join('\n')+'\n');
 const webEnv=path.join(root,'apps/web/.env.cms-local');
 if(!fs.existsSync(webEnv))fs.writeFileSync(webEnv,'APIN_CONTENT_SOURCE=cms\nCMS_URL=http://127.0.0.1:1337\nCMS_READ_TOKEN='+token+'\n');
 console.log('Created ignored local environment files. No existing file overwritten.');
}
cp.execFileSync('docker',['compose','--env-file',file,'-f',path.join(root,'infra/compose.local.yml'),'up','-d','--wait'],{stdio:'inherit'});
