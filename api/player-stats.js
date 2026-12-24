// Vercel serverless function. Keep FOOTBALL_API_KEY in Vercel environment variables.
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 const key=process.env.FOOTBALL_API_KEY;
 if(!key)return res.status(503).json({error:'FOOTBALL_API_KEY is missing in Vercel'});
 try{
  const upstream=await fetch('https://v3.football.api-sports.io/players/topscorers?league=39&season=2024',{headers:{'x-apisports-key':key}});
  const data=await upstream.json();
  if(!upstream.ok||data.errors&&(Array.isArray(data.errors)?data.errors.length:Object.keys(data.errors).length))return res.status(502).json({error:'Football provider returned an error. Check API plan, key and available seasons.'});
  const players=(Array.isArray(data.response)?data.response:[]).slice(0,20).map(item=>{const s=(item.statistics||[])[0]||{};return {name:item.player?.name||'Unknown',team:s.team?.name||null,goals:s.goals?.total??null,assists:s.goals?.assists??null,appearances:s.games?.appearences??null}});
  res.setHeader('Cache-Control','s-maxage=3600, stale-while-revalidate=600');
  return res.status(200).json({competition:'Premier League',season:'2024/25',players});
 }catch(e){return res.status(502).json({error:'Football data temporarily unavailable'});}
}
