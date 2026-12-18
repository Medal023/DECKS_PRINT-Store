"use strict";
window.BannerAdmin=(()=>{
  let rows=[],existingPath=null,previewUrl=null,saving=false;
  const f=document.getElementById("bannerForm"),list=document.getElementById("bannerList"),v=f.elements;
  const textFields=document.getElementById("bannerTextFields"),imageFields=document.getElementById("bannerImageFields"),preview=document.getElementById("bannerImagePreview"),imageStatus=document.getElementById("bannerImageStatus");
  const types={"image/jpeg":"jpg","image/png":"png","image/webp":"webp"};
  function releasePreview(){if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null}}
  function updateMode(){
    const image=v.banner_type.value==="image";
    textFields.hidden=image;imageFields.hidden=!image;
    document.getElementById("bannerTitleLabel").textContent=image?"Nome do banner / descrição da imagem (acessibilidade)":"Título";
    v.image_file.required=image&&!existingPath;
    if(!image){releasePreview();v.image_file.value="";preview.hidden=true;preview.removeAttribute("src");return}
    releasePreview();const file=v.image_file.files[0];
    if(file){previewUrl=URL.createObjectURL(file);preview.src=previewUrl}
    else if(existingPath)preview.src=DB.image(existingPath);
    else preview.removeAttribute("src");
    preview.hidden=!file&&!existingPath;
    imageStatus.textContent=file?file.name:existingPath?"Imagem atual — selecione outro arquivo apenas para substituí-la.":"Selecione uma arte pronta.";
  }
  function reset(){f.reset();existingPath=null;v.id.value="";v.position.value=Math.max(0,...rows.map(b=>b.position))+10;v.active.checked=true;updateMode()}
  function edit(b){f.reset();existingPath=b.image_path||null;for(const k of ["id","title","subtitle","eyebrow","action","button_text","theme","position","duration"])v[k].value=b[k]??"";v.active.checked=b.active;v.banner_type.value=existingPath?"image":"text";updateMode();f.scrollIntoView({block:"start"})}
  function button(t,fn){const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=async()=>{if(saving)return;b.disabled=true;try{await fn()}catch(e){say("Erro: "+e.message)}finally{b.disabled=false}};return b}
  async function load(){
    rows=await DB.get("decks_banners","order=position.asc,id.asc",token);list.replaceChildren();
    for(const b of rows){
      const card=document.createElement("div");card.className="admin-card";
      const box=document.createElement("div");
      if(b.image_path){const img=document.createElement("img");img.className="banner-admin-preview";img.src=DB.image(b.image_path);img.alt=b.title;box.append(img);const name=document.createElement("h3");name.textContent=b.title;box.append(name)}
      else{box.style.cssText="border-radius:12px;padding:20px;margin-bottom:12px;overflow-wrap:anywhere;background:"+(b.theme==="light"?"#ededed;color:#171717":b.theme==="green"?"#125a38;color:white":"#171717;color:white");for(const [tag,value] of [["small",b.eyebrow],["h3",b.title],["p",b.subtitle]]){const e=document.createElement(tag);e.textContent=value;box.append(e)}}
      if(b.action!=="none"){const e=document.createElement("strong");e.textContent=b.button_text||b.action;box.append(e)}
      const info=document.createElement("p");info.textContent=(b.image_path?"Imagem pronta":"Texto")+" · "+(b.active?"Ativo":"Oculto")+" · Ordem "+b.position+" · "+b.duration+" segundos";
      card.append(box,info,button("Editar",()=>edit(b)),button(b.active?"Ocultar":"Ativar",async()=>{const result=await DB.write("decks_banners","PATCH","id=eq."+b.id,{active:!b.active},token);if(!result?.length)throw Error("Alteração não gravada");await load()}),button("Excluir",async()=>{if(!confirm("Excluir este banner?"))return;const result=await DB.write("decks_banners","DELETE","id=eq."+b.id,{},token);if(!result?.length)throw Error("Exclusão não realizada");await load();reset()}));list.append(card)
    }
    if(!rows.length)list.textContent="Nenhum banner cadastrado. A loja usa os banners de reserva."
  }
  async function upload(file){
    if(!types[file.type]||file.size>5242880||!file.size)throw Error("Use JPG, PNG ou WebP de até 5 MB.");
    const url=URL.createObjectURL(file);
    try{const img=new Image();img.src=url;await img.decode();if(!img.naturalWidth)throw Error("Imagem inválida.")}catch{throw Error("Não foi possível abrir a imagem. Selecione uma arte válida.")}finally{URL.revokeObjectURL(url)}
    const path="banners/"+crypto.randomUUID()+"."+types[file.type];
    await DB.request("/storage/v1/object/decks-images/"+path,{method:"POST",body:file,headers:{"Content-Type":file.type}},token);
    return path
  }
  v.banner_type.onchange=updateMode;
  v.image_file.onchange=()=>{const file=v.image_file.files[0];if(file&&(!types[file.type]||!file.size||file.size>5242880)){v.image_file.value="";updateMode();imageStatus.textContent="Arquivo inválido. Use JPG, PNG ou WebP de até 5 MB.";return}updateMode()};
  f.onsubmit=async e=>{
    e.preventDefault();if(saving)return;
    const submit=f.querySelector("button[type=submit]");saving=true;submit.disabled=true;
    let uploaded=null,saved=false;
    try{
      const id=v.id.value,isImage=v.banner_type.value==="image",file=v.image_file.files[0];
      const data={title:v.title.value.trim(),subtitle:v.subtitle.value,eyebrow:v.eyebrow.value,action:v.action.value,button_text:v.button_text.value,theme:v.theme.value,position:Number(v.position.value),duration:Number(v.duration.value),active:v.active.checked,image_path:isImage?existingPath:null};
      if(!data.title)throw Error("Informe o título ou nome do banner.");
      if(isImage&&file){imageStatus.textContent="Enviando imagem...";uploaded=await upload(file);data.image_path=uploaded}
      if(isImage&&!data.image_path)throw Error("Selecione uma imagem.");
      const result=await DB.write("decks_banners",id?"PATCH":"POST",id?"id=eq."+encodeURIComponent(id):"",data,token);
      if(!result?.length)throw Error("Banner não gravado");saved=true;
      reset();say("Banner salvo com sucesso.");await load();reset()
    }catch(e){if(uploaded&&!saved){existingPath=uploaded;v.image_file.value="";updateMode()}say(saved?"Banner salvo. Não foi possível atualizar a lista: "+e.message:"Erro: "+e.message);if(v.banner_type.value==="image")imageStatus.textContent=saved?"Banner salvo.":"Não foi possível salvar. Confira os dados e tente novamente."}
    finally{saving=false;submit.disabled=false}
  };
  document.getElementById("bannerReset").onclick=()=>{if(!saving)reset()};
  document.querySelector(".admin-nav [data-go=Banners]").addEventListener("click",()=>load().catch(e=>say(e.message)));
  updateMode();
  return{load}
})();
