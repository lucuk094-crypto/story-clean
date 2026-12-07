// Vercel Function: POST /api/upload  -> simpan ke Supabase Storage + buat kode
import { createClient } from '@supabase/supabase-js'

export const config = { api: { bodyParser: false } }

function genCode(){
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  const r=n=>Array.from({length:n},()=>chars[Math.floor(Math.random()*chars.length)]).join('')
  return `${r(6)}-${r(5)}-${r(5)}`
}

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)

  // Baca multipart manual (pakai busboy/formidable di Vercel)
  // Untuk ringkas, contoh ini pakai formidable
  const formidable = (await import('formidable')).default
  const form = formidable({ maxFileSize: 300*1024*1024 })
  form.parse(req, async (err, fields, files)=>{
    if(err) return res.status(400).json({error:'Gagal upload'})
    const file = files.media
    if(!file) return res.status(400).json({error:'File tidak ada'})

    const f = Array.isArray(file) ? file[0] : file
    const fs = await import('fs')
    const buf = fs.readFileSync(f.filepath)
    const code = genCode()
    const ext = f.originalFilename?.split('.').pop() || 'mp4'
    const path = `story-hd/${code}.${ext}`

    const { error: upErr } = await supabase.storage.from('story-hd').upload(path, buf, { contentType: f.mimetype, upsert:true })
    if(upErr) return res.status(500).json({error: upErr.message})

    const { data:{ publicUrl } } = supabase.storage.from('story-hd').getPublicUrl(path)

    await supabase.from('jobs').insert({ code, file_name: f.originalFilename, file_size: f.size, file_url: publicUrl, status:'ready' })

    // langsung ready (tanpa antre). Kalau mau pakai antre, set status processing dulu
    return res.json({ success:true, job: code, code }) // job = code biar polling lama tetap jalan
  })
}
