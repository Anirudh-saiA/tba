const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const {spawn}=require('node:child_process')
const ROOT=path.join(__dirname,'site'), HOST='127.0.0.1', PORT=4173
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'}
const server=http.createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
  let pathname
  try {pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname)} catch {res.writeHead(400);return res.end()}
  if(pathname.endsWith('/'))pathname+='index.html'
  const file=path.resolve(ROOT,'.'+pathname)
  if(!file.startsWith(ROOT+path.sep)){res.writeHead(403);return res.end()}
  fs.stat(file,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404);return res.end('Not found')}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'})
    if(req.method==='HEAD')return res.end()
    fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
  })
})
server.on('error',error=>{console.error('Could not start TBA: '+error.message);console.error('If port 4173 is in use, close the previous TBA server and retry.');process.exitCode=1})
let refreshing=false
async function refreshNews(){
  if(refreshing||process.argv.includes('--no-refresh'))return
  refreshing=true
  try{
    const {update}=require('./refresh.cjs')
    if(await update()){
      const data=JSON.parse(fs.readFileSync(path.join(__dirname,'src/dispatch.json'),'utf8'))
      const tmp=path.join(ROOT,'news.json.tmp')
      fs.writeFileSync(tmp,JSON.stringify(data))
      fs.renameSync(tmp,path.join(ROOT,'news.json'))
      console.log('News cache refreshed.')
    }
  }catch(err){console.warn('News refresh failed; keeping previous snapshot:',err.message)}
  finally{refreshing=false}
}
server.listen(PORT,HOST,()=>{
  refreshNews()
  setInterval(refreshNews,900000).unref()
  console.log('TBA is running at http://127.0.0.1:4173/')
  console.log('Keep this window open. Press Ctrl+C to stop.')
  if(process.platform==='win32'&&!process.argv.includes('--no-browser')){
    spawn('explorer.exe',['http://127.0.0.1:4173/'],{detached:true,stdio:'ignore'}).on('error',()=>console.log('Open the address above in Chrome.')).unref()
  }
})
