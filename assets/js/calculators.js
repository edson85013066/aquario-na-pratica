// Calculadoras do Aquário na Prática
(() => {
  const num = id => Number(document.getElementById(id)?.value);
  const show = (id, message) => { const el=document.getElementById(id); if(el) el.textContent=message; };
  const valid = (...values) => values.every(v => Number.isFinite(v) && v>0);
  document.getElementById("calcVolume")?.addEventListener("click",()=>{
    const [l,w,h]=["length","width","height"].map(num);
    show("volumeResult",valid(l,w,h)?`Volume bruto estimado: ${(l*w*h/1000).toFixed(2).replace(".",",")} litros.`: "Preencha as três medidas com valores maiores que zero.");
  });
  document.getElementById("calcTpa")?.addEventListener("click",()=>{
    const v=num("tpaVolume"),p=num("tpaPercent");
    show("tpaResult",valid(v,p)&&p<=100?`Troca estimada: ${(v*p/100).toFixed(2).replace(".",",")} litros.`:"Informe um volume válido e um percentual entre 1 e 100.");
  });
  document.getElementById("calcFlow")?.addEventListener("click",()=>{
    const f=num("flow"),v=num("flowVolume");
    show("flowResult",valid(f,v)?`Vazão nominal equivalente a ${(f/v).toFixed(1).replace(".",",")} vezes o volume por hora.`:"Informe valores maiores que zero.");
  });
  document.getElementById("calcSubstrate")?.addEventListener("click",()=>{
    const [l,w,d]=["subLength","subWidth","subDepth"].map(num);
    show("substrateResult",valid(l,w,d)?`Volume aproximado: ${(l*w*d/1000).toFixed(2).replace(".",",")} litros de substrato.`:"Preencha as três medidas com valores maiores que zero.");
  });
})();
