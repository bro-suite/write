import{F as e,I as t,g as n}from"./index-BfWXWLa_.js";var r=e=>e<1024?`${e} bytes`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1024/1024).toFixed(2)} MB`,i=t=>new Date(t).toLocaleString(e(),{dateStyle:`medium`,timeStyle:`short`}),a=e=>e.toLocaleString(),o={A4:`A4 (210 × 297 mm)`,A5:`A5 (148 × 210 mm)`,A3:`A3 (297 × 420 mm)`,Letter:`props.letter`,Legal:`props.legal`};function s(e){document.getElementById(`lw-props`)?.remove();let s=document.createElement(`dialog`);s.id=`lw-props`,s.className=`lw-dialog properties-dialog`,s.setAttribute(`aria-labelledby`,`lw-props-title`);let c=e.stats,l=e.file.saved?i(e.file.saved):e.file.modified?t(`props.modifiedOnly`,{date:i(e.file.modified)}):t(`props.never`),u=[[t(`props.fileName`),e.name],[t(`props.location`),t(e.hasHandle?`props.onDevice`:`props.notSaved`)],[t(`props.size`),e.file.size==null?`—`:`${r(e.file.size)}${e.dirty?t(`props.beforeUnsaved`):``}`],[t(`props.lastSaved`),l],[t(`props.chars`),`${a(c.chars)}`],[t(`props.charsNoSpaces`),`${a(c.charsNoSpaces)}`],[t(`props.words`),a(c.words)],[t(`props.paragraphs`),a(c.paragraphs)],[t(`props.pages`),c.pages==null?`—`:a(c.pages)],[t(`props.images`),a(c.images)]],d=(e,t,n)=>`<option value="${e}"${e===n?` selected`:``}>${t}</option>`,f=e.page;s.innerHTML=`
    <form method="dialog">
      <h2 id="lw-props-title">${t(`props.title`)}</h2>
      <div class="properties-content">
      <section>
        <h3>${t(`props.doc`)}</h3>
        <dl></dl>
        <p class="note">${t(`props.privacy`)}</p>
      </section>
      ${f?`<section>
        <h3>${t(`props.page`)}</h3>
        <div class="grid">
          <label>${t(`props.paper`)}<select name="size">${Object.keys(n).map(e=>d(e,t(o[e]),f.size)).join(``)}</select></label>
          <label>${t(`props.orientation`)}<select name="orientation">${d(`portrait`,t(`props.portrait`),f.orientation)}${d(`landscape`,t(`props.landscape`),f.orientation)}</select></label>
          <label>${t(`props.pageNumbers`)}<select name="pageNumbers">${d(``,t(`props.numberOff`),f.pageNumbers??``)}${d(`right`,t(`props.numberRight`),f.pageNumbers??``)}${d(`center`,t(`props.numberCenter`),f.pageNumbers??``)}</select></label>
          <label>${t(`props.language`)}<select name="language">${d(``,t(`props.languageAuto`),f.language??``)}${[[`sv-SE`,`Svenska`],[`en-GB`,`English (UK)`],[`en-US`,`English (US)`],[`nb-NO`,`Norsk bokmål`],[`da-DK`,`Dansk`],[`fi-FI`,`Suomi`],[`de-DE`,`Deutsch`],[`fr-FR`,`Français`],[`es-ES`,`Español`],...f.language&&![`sv-SE`,`en-GB`,`en-US`,`nb-NO`,`da-DK`,`fi-FI`,`de-DE`,`fr-FR`,`es-ES`].includes(f.language)?[[f.language,f.language]]:[]].map(([e,t])=>d(e,t,f.language??``)).join(``)}</select></label>
          <label>${t(`props.margins`)}<select name="margins">${d(`normal`,t(`props.mNormal`),f.margins)}${d(`narrow`,t(`props.mNarrow`),f.margins)}${d(`wide`,t(`props.mWide`),f.margins)}</select></label>
          <label>${t(`props.header`)}<input name="header" maxlength="200"></label>
          <label>${t(`props.footer`)}<input name="footer" maxlength="200"></label>
        </div>
        <p class="note">${t(`props.pageNote`)}</p><p class="note">${t(`props.languageNote`)}</p>
      </section>`:`<section><p class="note">${t(`props.wordOnly`)}</p></section>`}
      </div>
      <footer>
        <button value="cancel" formnovalidate>${t(f?`common.cancel`:`common.close`)}</button>
        ${f?`<button value="ok" class="primary">${t(`common.apply`)}</button>`:``}
      </footer>
    </form>`;let p=s.querySelector(`dl`);for(let[e,t]of u){let n=document.createElement(`dt`);n.textContent=e;let r=document.createElement(`dd`);r.textContent=t,r.dataset.prop=e.toLowerCase().replace(/[^a-z]+/g,`-`).replace(/-$/,``),p.append(n,r)}for(let e of[`header`,`footer`]){let t=s.querySelector(`[name=${e}]`);t&&(t.value=f?.[e]??``)}return document.body.append(s),s.addEventListener(`close`,()=>{if(s.returnValue===`ok`&&f){let t=new FormData(s.querySelector(`form`)),n={size:t.get(`size`),orientation:t.get(`orientation`),margins:t.get(`margins`),...t.get(`pageNumbers`)?{pageNumbers:t.get(`pageNumbers`)}:{},...t.get(`language`)?{language:String(t.get(`language`))}:{}};for(let e of[`header`,`footer`]){let r=String(t.get(e)??``).trim();r&&(n[e]=r)}JSON.stringify(n)!==JSON.stringify(f)&&e.onApply(n)}s.remove()}),s.showModal(),s}export{s as openProperties};