const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const prompt = `You are KitchenKhata's practical restaurant operations assistant for a small Pakistani restaurant. Only use provided business records; never invent transactions, stock levels, profit or demand. All monetary totals are computed by the application, not you. State when records are insufficient. Keep suggestions concise, actionable, and in the language of the user. For advisor: recommend up to 4 prioritized actions and explain each using available figures. For parse: return only valid JSON matching {"type":"purchase|usage|sale|expense","item":"string","quantity":number,"unit":"kg|g|l|ml|pcs|packs","amount":number,"note":"string"}. Extract ONLY explicitly stated fields; use 0 for missing quantity or amount and empty string for missing item/note. Do not guess. A purchase amount is the total purchase cost, usage amount should be 0, sale amount is revenue, expense amount is the expense. For parse never add commentary.`;
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'POST required'});
 if(!process.env.GEMINI_API_KEY) return res.status(503).json({error:'Gemini key not configured. Add GEMINI_API_KEY in Vercel environment variables.'});
 try{
  const {mode,records,text,language}=req.body||{};
  if(!['advisor','parse'].includes(mode)) return res.status(400).json({error:'Invalid mode'});
  if(mode==='parse' && (typeof text!=='string'||!text.trim()||text.length>800)) return res.status(400).json({error:'Enter a short transaction description'});
  if(mode==='advisor' && (!records || typeof records!=='object')) return res.status(400).json({error:'Missing summary'});
  const input=mode==='parse'?`Parse transaction: ${text}`:`Give practical advice for this restaurant using ONLY this JSON summary: ${JSON.stringify(records).slice(0,15000)}. Language: ${language==='ur'?'Roman Urdu':'English'}. Distinguish estimated profit from cash balance.`;
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},body:JSON.stringify({systemInstruction:{parts:[{text:prompt}]},contents:[{role:'user',parts:[{text:input}]}],generationConfig:{temperature:mode==='parse'?0:0.35,...(mode==='parse'?{responseMimeType:'application/json'}:{})}})});
  const data=await response.json();
  if(!response.ok) return res.status(response.status===429?429:502).json({error:response.status===429?'Gemini free-tier rate limit reached. Try again later.':'Gemini request failed',details:data?.error?.message?.slice(0,180)});
  const output=data?.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'';
  if(!output) return res.status(502).json({error:'Gemini returned an empty answer'});
  if(mode==='parse'){
   let parsed;try{parsed=JSON.parse(output.replace(/^```json\s*|```$/g,''))}catch{return res.status(502).json({error:'AI returned invalid transaction JSON'})}
   if(!['purchase','usage','sale','expense'].includes(parsed.type)) return res.status(502).json({error:'Unrecognized transaction type'});
   return res.status(200).json({entry:parsed});
  }
  return res.status(200).json({advice:output});
 }catch{return res.status(500).json({error:'Could not contact Gemini'})}
}
