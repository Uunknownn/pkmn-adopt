// @part Transfer (códigos de transferência)

// --- TRANSFER CENTER ---
let TC_SEL="", TC_LAST_CODE="";
function tcTrainerId(){
  S.tcSenderId = S.tcSenderId || ("TR_" + Math.random().toString(36).slice(2,10) + "_" + Date.now().toString(36));
  return S.tcSenderId;
}
function tcMonOpts(sel){
  const a=[];
  S.party.forEach((c,i)=>c&&c.t==="mon"&&a.push(["p:"+i,c]));
  S.box.forEach((c,i)=>c&&c.t==="mon"&&a.push(["b:"+i,c]));
  a.sort(([,x],[,y])=>(x.d||9999)-(y.d||9999)||(y.lv||1)-(x.lv||1));
  return '<option value="">— Escolher Pokémon —</option>'+a.map(([v,c])=>`<option value="${v}"${v===sel?" selected":""}>${dexLabel(c)} ${v[0]==="p"?"Party":"Box"} · ${c.fey?"Galaxy ":""}${c.s?"✨ ":""}${N[c.d-1]} (${ensureGender(c)}) Nv ${c.lv}${c.it&&IT[c.it]?` [${IT[c.it][0]}]`:""}</option>`).join("");
}
function tcXorCipher(bytes, keyStr){
  const k=[];
  for(let i=0;i<keyStr.length;i++)k.push(keyStr.charCodeAt(i)&255);
  if(!k.length)k.push(73,157,211);
  const out=new Uint8Array(bytes.length);
  for(let i=0;i<bytes.length;i++){
    out[i]=bytes[i]^k[i%k.length]^((i*31+17)&255);
  }
  return out;
}
function tcChecksum(str){
  let h=0x811c9dc5;
  for(let i=0;i<str.length;i++){
    h^=str.charCodeAt(i);
    h=Math.imul(h,0x01000193)>>>0;
  }
  return h.toString(16).padStart(8,"0");
}
function encodeTransferPayload(monObj){
  const senderId=tcTrainerId();
  const nonce=Math.random().toString(36).slice(2,10)+"_"+Date.now().toString(36);
  const payload={
    v:2,
    nid:nonce,
    sid:senderId,
    mon:{
      t:"mon",
      d:monObj.d,
      r:monObj.r,
      lv:monObj.lv||1,
      xp:monObj.xp||0,
      s:monObj.fey?0:(monObj.s?1:0),
      fey:monObj.fey?1:0,
      g:ensureGender(monObj)
    },
    item:null
  };
  if(monObj.it&&IT[monObj.it]){
    const itId=monObj.it;
    const def=IT[itId];
    payload.item={
      id:itId,
      data:[def[0],0,def[2],def[3],1,def[5]!=null?def[5]:Math.max(1,Math.floor((def[1]||0)/4))],
      giftData:(def[2]==="gift"&&S.gifts&&S.gifts[itId])?S.gifts[itId]:null
    };
  }
  const jsonStr=JSON.stringify(payload);
  const utf8Bytes=new TextEncoder().encode(jsonStr);
  const secret="PKX_TC_V18_"+jsonStr.length;
  const xored=tcXorCipher(utf8Bytes,secret);
  let bin="";
  for(let i=0;i<xored.length;i++)bin+=String.fromCharCode(xored[i]);
  const b64=btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  const chk=tcChecksum(b64);
  return "PKXTC2." + b64 + "." + chk;
}
function decodeTransferPayload(codeStr){
  const raw=(codeStr||"").trim();
  const parts=raw.split(".");
  if(parts.length!==3||parts[0]!=="PKXTC2")throw new Error("Formato de código inválido.");
  const b64Part=parts[1],chkPart=parts[2];
  if(tcChecksum(b64Part)!==chkPart)throw new Error("Código corrompido ou adulterado.");
  let b64=b64Part.replace(/-/g,"+").replace(/_/g,"/");
  while(b64.length%4)b64+="=";
  const bin=atob(b64);
  const xored=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)xored[i]=bin.charCodeAt(i);
  let decoded=null;
  for(let len=10;len<=4096;len++){
    try{
      const txt=new TextDecoder().decode(tcXorCipher(xored,"PKX_TC_V18_"+len));
      if(txt.startsWith('{"v":2,"nid":')&&txt.length===len){
        decoded=JSON.parse(txt);
        break;
      }
    }catch(e){}
  }
  if(!decoded||!decoded.mon||!decoded.nid||!decoded.sid||typeof decoded.mon.d!=="number"||decoded.mon.d<1||decoded.mon.d>N.length){
    throw new Error("Dados do Pokémon inválidos no código.");
  }
  return decoded;
}
function generateTransferCode(){
  if(!TC_SEL)return toast("Selecione um Pokémon (exceto ovos) para gerar o código.");
  const srcArr=TC_SEL[0]==="p"?S.party:S.box;
  const idx=+TC_SEL.slice(2);
  const c=srcArr[idx];
  if(!c||c.t!=="mon")return toast("Apenas Pokémon podem ser enviados pelo Transfer.");
  const ok=pkConfirm(`⚠️ ATENÇÃO: Esta é uma ação SEM VOLTA! Ao gerar o código, ${N[c.d-1]} (Nv ${c.lv})${c.it&&IT[c.it]?` e o item ${IT[c.it][0]}`:""} serão removidos permanentemente da sua conta e você não poderá resgatar este código. Deseja continuar?`);
  if(!ok)return;
  const code=encodeTransferPayload(c);
  srcArr.splice(idx,1);
  TC_SEL="";
  TC_LAST_CODE=code;
  toast(`📡 ${N[c.d-1]} convertido em código e removido permanentemente!`);
  render();
}
function copyTransferCode(){
  const ta=$("TC_OUT");
  const val=(ta?ta.value:TC_LAST_CODE||"").trim();
  if(!val)return toast("Nenhum código gerado para copiar.");
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(val).then(()=>toast("📋 Código copiado para a área de transferência!")).catch(()=>{
      if(ta){ta.select();document.execCommand("copy");}
      toast("📋 Código selecionado/copiado.");
    });
  }else if(ta){
    ta.select();
    try{document.execCommand("copy");toast("📋 Código copiado!")}catch(e){toast("Selecione e copie o código manualmente.")}
  }
}
function redeemTransferCode(){
  cleanParty();
  if(S.party.length>=6)return toast("Sua Party está cheia (6/6)! Libere espaço na Party para resgatar.");
  const inp=$("TC_IN");
  const raw=(inp?inp.value:"").trim();
  if(!raw)return toast("Cole um código de transferência válido.");
  let data;
  try{
    data=decodeTransferPayload(raw);
  }catch(err){
    return toast("⚠️ "+err.message);
  }
  if(data.sid===tcTrainerId()){
    return toast("⚠️ Você não pode resgatar um código gerado por você mesmo!");
  }
  S.tcRedeemed=Array.isArray(S.tcRedeemed)?S.tcRedeemed:[];
  const codeKey=data.nid+"|"+tcChecksum(raw);
  if(S.tcRedeemed.includes(codeKey)||S.tcRedeemed.includes(data.nid)){
    return toast("⚠️ Este código já foi resgatado anteriormente e não pode ser usado novamente.");
  }
  const m=data.mon;
  const monObj={
    t:"mon",
    d:m.d,
    r:(isMega(m.d)?5:(typeof m.r==="number"?m.r:R(root(m.d)))),
    lv:Math.max(1,Math.floor(m.lv||1)),
    xp:Math.max(0,Math.floor(m.xp||0)),
    it:0,
    s:m.fey?0:(m.s?1:0),
    fey:m.fey?1:0,
    g:(m.g&&["M","F","N"].includes(m.g))?m.g:rollGender(m.d),
    nh:1,
    had:ownedSpecies().has(m.d),
    src:"transfer"
  };
  if(data.item&&data.item.id){
    const itemId=String(data.item.id).slice(0,32);
    if(!IT[itemId]){
      const info=Array.isArray(data.item.data)?data.item.data:[];
      const iName=String(info[0]||("Relíquia "+itemId)).slice(0,40);
      const iTy=String(info[2]||"x");
      const iVal=Number(info[3])||1;
      const iSell=Number(info[5])||100;
      const newDef=[iName,0,iTy,iVal,1,iSell];
      IT[itemId]=newDef;
      S.ci=S.ci||{};
      S.ci[itemId]=newDef;
    }
    if(data.item.giftData){
      S.gifts=S.gifts||{};
      S.gifts[itemId]=data.item.giftData;
    }
    monObj.it=itemId;
  }
  S.tcRedeemed.push(codeKey);
  S.party.push(monObj);
  grantDuelCard(monObj);
  S.st.trades=(S.st.trades||0)+1;
  if(inp)inp.value="";
  toast(`🎉 Resgatou ${monObj.s?"✨ ":""}${N[monObj.d-1]} (Nv ${monObj.lv})${monObj.it&&IT[monObj.it]?` com ${IT[monObj.it][0]}`:""} na Party!`);
  render();
}
function transferCenterUi(){
  cleanParty();
  const freeSlots=6-S.party.length;
  $("TC").innerHTML=`
    <h3>Transfer</h3>
    <p class="hint" style="color:#dc2626"><b>⚠️ Aviso importante: gerar um código é uma ação SEM VOLTA!</b> O Pokémon selecionado e seu item equipado serão removidos permanentemente e você não poderá resgatar o próprio código. Cada código só pode ser resgatado uma única vez e exige vaga livre na Party (${S.party.length}/6).</p>
    <div class="card" style="cursor:default;align-items:stretch;text-align:left;gap:8px;margin-bottom:12px">
      <b>📤 Enviar Pokémon (Ação Sem Volta)</b>
      <div class="ap">
        <select onchange="TC_SEL=this.value" style="flex:1;min-width:210px">${tcMonOpts(TC_SEL)}</select>
        <button class="b dn-b" onclick="generateTransferCode()">🔐 Gerar Código (Sem Volta)</button>
      </div>
      <textarea id="TC_OUT" rows="3" readonly placeholder="O código encriptado aparecerá aqui..." style="width:100%;padding:8px 10px;border:1.5px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font-family:monospace;font-size:12px;resize:vertical">${esc(TC_LAST_CODE)}</textarea>
      <div class="ap">
        <button class="b sec-b" onclick="copyTransferCode()">📋 Copiar Código</button>
      </div>
    </div>
    <div class="card" style="cursor:default;align-items:stretch;text-align:left;gap:8px">
      <b>📥 Resgatar Pokémon (Espaço livre na Party: ${freeSlots}/6)</b>
      <textarea id="TC_IN" rows="3" placeholder="Cole aqui o código de transferência..." style="width:100%;padding:8px 10px;border:1.5px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font-family:monospace;font-size:12px;resize:vertical"></textarea>
      <div class="ap">
        <button class="b ok-b" onclick="redeemTransferCode()"${freeSlots<=0?" disabled":""}>✨ Resgatar Pokémon</button>
        ${freeSlots<=0?'<span class="mut" style="color:#ef4444">Party cheia (6/6).</span>':""}
      </div>
    </div>
  `;
}
