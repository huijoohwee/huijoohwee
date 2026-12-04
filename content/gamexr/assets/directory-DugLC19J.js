import{t as e}from"./offline-shell-D1k9oRkj.js";var t={schema:`gamexr-games-registry/v1`,basePath:`/gamexr/games/`,entries:[{slug:`spatial-flight-lab`,title:`Spatial Flight Lab`,kind:`runtime`,canonicalRoute:`/gamexr/games/spatial-flight-lab/`,aliases:[`/gamexr/flight/`],sourceRoot:`games/spatial-flight-lab`,summary:`Local flight, scene tuning, and offline play.`},{slug:`huhou`,title:`Huhou`,kind:`static`,canonicalRoute:`/gamexr/games/huhou/`,aliases:[`/gamexr/huhou/`],sourceRoot:`public/games/huhou`,summary:`The Amber Howl, a static bestiary.`}]}.entries;function n(e){return e.replace(/[&<>"]/gu,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]??e)}function r(e){return e===`runtime`?`Flight`:e===`static`?`Bestiary`:`Game`}function i(e){e.innerHTML=`
    <section class="directory" aria-labelledby="directory-title">
      <header class="directory-header">
        <img src="/gamexr/icons/gamexr.svg" alt="" width="42" height="42" />
        <div>
          <h1 id="directory-title">GameXR</h1>
          <p>Local games. Spatial Flight Lab is the flight runtime.</p>
        </div>
      </header>
      <ul class="game-list">${t.map(e=>`
    <li>
      <a class="game-card" href="${n(e.canonicalRoute)}">
        <small>${n(r(e.kind))}</small>
        <strong>${n(e.title)}</strong>
        <p>${n(e.summary)}</p>
      </a>
    </li>
  `).join(``)}</ul>
      <p class="directory-status" id="offline-status">Installable after production build</p>
    </section>
  `,e.setAttribute(`aria-busy`,`false`)}async function a(){let t=document.getElementById(`app`);if(!t)throw Error(`GameXR directory root is missing.`);i(t),await e()}a().catch(e=>{let t=document.getElementById(`app`),n=e instanceof Error?e.message:`GameXR directory failed to open.`;t&&(t.textContent=n,t.setAttribute(`aria-busy`,`false`)),console.error(`[GameXR] directory blocked:`,e)});