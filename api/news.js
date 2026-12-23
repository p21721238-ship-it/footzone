// Vercel server-side function. The API key never enters browser JavaScript.
export async function GET(request) {
  if (!process.env.GNEWS_API_KEY) {
    return Response.json({ error: 'GNEWS_API_KEY is not configured.' }, { status: 503 });
  }
  const endpoint = new URL('https://gnews.io/api/v4/search');
  endpoint.searchParams.set('q', '(soccer OR "Premier League" OR "Champions League" OR "La Liga" OR "Bundesliga") AND NOT NFL AND NOT "American football"');
  endpoint.searchParams.set('lang', 'en');
  endpoint.searchParams.set('max', '10');
  endpoint.searchParams.set('sortby', 'publishedAt');
  try {
    const upstream = await fetch(endpoint, {
      headers: { 'X-Api-Key': process.env.GNEWS_API_KEY },
      signal: AbortSignal.timeout(8500)
    });
    if (!upstream.ok) return Response.json({error:'News provider unavailable'}, {status:502});
    const data = await upstream.json();
    return Response.json({ articles: Array.isArray(data.articles) ? data.articles : [] }, {
      headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=900' }
    });
  } catch (error) {
    console.error('News fetch failed', error.message);
    return Response.json({error:'Could not retrieve headlines'}, {status:502});
  }
}
