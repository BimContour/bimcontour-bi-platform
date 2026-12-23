import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const read=p=>fs.readFileSync(p,'utf8')
const profile=JSON.parse(read('profile.json'))
export function bindAdapter(adapter){
 if(adapter?.id!==profile.source || !['models','versions','columns','rows','geometry'].every(k=>typeof adapter[k]==='function')) throw Error('Incompatible data source')
 return adapter
}
for(const [p,hash] of Object.entries(profile.files)){
 const src=read('ui/'+p).slice(0,-1).replace('/* PLATFORM_SETUP */',()=>read('platform/setup/'+path.basename(p)+'.setup').slice(0,-1))
 const actual=createHash('sha1').update('blob '+Buffer.byteLength(src)+'\0'+src).digest('hex')
 if(actual!==hash) throw Error('Source mismatch '+p)
 const out='generated/web/src/'+p
 fs.mkdirSync(path.dirname(out),{recursive:true})
 fs.writeFileSync(out,src)
}
console.log(profile.source, Object.keys(profile.files).length,'files verified')
