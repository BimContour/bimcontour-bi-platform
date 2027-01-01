import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
const profile=JSON.parse(read('profile.json'))
export function bindAdapter(adapter){
 if(adapter?.id!==profile.source || !['models','versions','columns','rows','geometry'].every(k=>typeof adapter[k]==='function')) throw Error('Incompatible data source')
 return adapter
}
fs.cpSync('platform/core','generated',{recursive:true})
fs.cpSync('adapter','generated',{recursive:true})
fs.writeFileSync('generated/server/src/product.mjs','export const productSource='+JSON.stringify(profile.source))
if(profile.source==='bimcontour'){
 // BimContour pins the same renderer and transport as the standalone Viewer.
 const viewer='viewer/src/core'
 const target='generated/web/src/components/bimcontour-viewer/core'
 if(!fs.existsSync(viewer)) throw Error('Run git submodule update --init for the viewer and platform')
 fs.cpSync(viewer,target,{recursive:true})
 const file='generated/web/package.json'
 const pkg=JSON.parse(read(file))
 delete pkg.dependencies['tangl-viewer']
 fs.writeFileSync(file,JSON.stringify(pkg,null,2))
 const lock='generated/web/package-lock.json'
 const data=JSON.parse(read(lock))
 delete data.packages[''].dependencies['tangl-viewer']
 delete data.packages['node_modules/tangl-viewer']
 fs.writeFileSync(lock,JSON.stringify(data,null,2))
}
for(const [p,hash] of Object.entries(profile.files)){
 const src=read('ui/'+p).slice(0,-1).replace('/* PLATFORM_SETUP */',()=>read('platform/setup/'+path.basename(p)+'.setup').slice(0,-1))
 const actual=createHash('sha1').update('blob '+Buffer.byteLength(src)+'\0'+src).digest('hex')
 if(actual!==hash) throw Error('Source mismatch '+p)
 const out='generated/web/src/'+p
 fs.mkdirSync(path.dirname(out),{recursive:true})
 fs.writeFileSync(out,src.replace('<SourceSwitch />',''))
}
console.log(profile.source, Object.keys(profile.files).length,'files verified')
