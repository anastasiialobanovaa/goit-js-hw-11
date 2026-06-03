import{a as p,S as m,i as c}from"./assets/vendor-BezXTN6Z.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const a of t.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();const d="56131780-53206f25f9992fd25cf079e43",g="https://pixabay.com/api/";function h(n){const r={key:d,q:n,image_type:"photo",orientation:"horizontal",safesearch:!0};return p.get(g,{params:r}).then(s=>s.data)}const l=document.querySelector(".gallery"),i=document.querySelector(".loader");let y=new m(".gallery a",{captionsData:"alt",captionDelay:250});function b(n){const r=n.map(({webformatURL:s,largeImageURL:o,tags:e,likes:t,views:a,comments:f,downloads:u})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${o}">
          <img class="gallery-image" src="${s}" alt="${e}" />
        </a>
        <div class="info-container">
          <p class="info-item"><b>Likes</b><span>${t}</span></p>
          <p class="info-item"><b>Views</b><span>${a}</span></p>
          <p class="info-item"><b>Comments</b><span>${f}</span></p>
          <p class="info-item"><b>Downloads</b><span>${u}</span></p>
        </div>
      </li>
    `).join("");l.insertAdjacentHTML("beforeend",r),y.refresh()}function L(){l.innerHTML=""}function S(){i&&i.classList.remove("is-hidden")}function P(){i&&i.classList.add("is-hidden")}const w=document.querySelector(".form");w.addEventListener("submit",q);function q(n){n.preventDefault();const r=n.currentTarget,s=r.elements["search-text"].value.trim();if(s===""){c.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}L(),S(),h(s).then(o=>{if(o.hits.length===0){c.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",backgroundColor:"#ef4040",messageColor:"#fff"});return}b(o.hits)}).catch(o=>{console.error(o),c.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"})}).finally(()=>{P(),r.reset()})}
//# sourceMappingURL=index.js.map
