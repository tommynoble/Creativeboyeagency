(()=>{
 if(window.self!==window.top)document.body.classList.add('in-viewer')
 const frame=document.querySelector('.wm-browser iframe')
 const external=document.querySelector('#wm-open')
 const links=[...document.querySelectorAll('.wm-switch a')]
 const title=document.querySelector('#wm-title')
 const tip=document.querySelector('#wm-tip')
 function current(url){
   const active=links.find(a=>a.href===url.origin+url.pathname)
   for(const a of links){
     if(a===active)a.setAttribute('aria-current','page')
     else a.removeAttribute('aria-current')
   }
   title.textContent=active?.textContent||'WEB.mil preview'
   tip.textContent=active?.dataset.tip||'Use the page links above to jump back to a featured screen.'
   external.href=url.href
 }
 current(new URL(frame.src))
 frame.addEventListener('load',()=>{
   try{
     const url=new URL(frame.contentWindow.location.href)
     if(url.origin===location.origin)current(url)
   }catch{/* Preserve the last local link for cross-origin destinations. */}
 })
 for(const a of links)a.onclick=e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   frame.loading='eager'
   frame.contentWindow.location.replace(a.href)
   current(new URL(a.href))
 }
})()
