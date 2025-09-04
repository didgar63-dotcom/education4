import Head from 'next/head'
export default function Home(){ return (
  <div style={{fontFamily:'Vazirmatn, Arial, sans-serif'}}>
    <Head><title>دیدگر — MVP Fixed</title></Head>
    <main style={{maxWidth:960, margin:'40px auto', padding:24}}>
      <h1 style={{fontSize:28}}>دیدگر — MVP (Fixed)</h1>
      <p>این نسخه اصلاح‌شده تضمین می‌کند که فایل‌های CSS و مسیرها صحیح هستند و روی Vercel بدون خطا بیایند.</p>
      <p>API سلامت: <code>/api/health</code></p>
      <p>برای دیپلوی: آپلود به GitHub و Import در Vercel (Build: npm run build).</p>
      <a href="/api/health" style={{display:'inline-block', marginTop:12, padding:'8px 12px', background:'#1D4ED8', color:'#fff', borderRadius:8, textDecoration:'none'}}>بررسی سلامت API</a>
    </main>
  </div>
) }
