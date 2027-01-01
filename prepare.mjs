import fs from 'node:fs'
import {geoContains} from 'd3-geo'
import {feature} from 'topojson-client'
import {build} from 'esbuild'
const topo=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'))
const land=feature(topo,topo.objects.land)
let dots=[]
for(let y=-80;y<86;y+=1.65){
 const n=Math.round(218*Math.cos(y*Math.PI/180))
 for(let j=0;j<n;j++){
 const x=j*360/n-180
 if(geoContains(land,[x,y]))dots.push([+x.toFixed(2),+y.toFixed(2)])
 }
}
fs.writeFileSync('src/land.json',JSON.stringify(dots))
for(const name of ['newsreader','source-sans-3']){
 const src='node_modules/@fontsource-variable/'+name+'/'
 fs.copyFileSync(src+'files/'+name+'-latin-wght-normal.woff2','site/assets/'+name+'.woff2')
 fs.copyFileSync(src+'LICENSE','site/assets/'+name+'-license.txt')
}
for(const name of ['world-atlas','three'])fs.copyFileSync('node_modules/'+name+'/LICENSE','site/assets/'+name+'-license.txt')
await build({entryPoints:['src/globe.js'],bundle:true,minify:true,outfile:'site/assets/globe.js',format:'iife',legalComments:'inline'})

