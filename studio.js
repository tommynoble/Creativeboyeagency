// Keep old homepage bookmarks usable without exposing the index filename.
if (location.pathname === '/index.html') {
  history.replaceState(history.state, '', '/' + location.search + location.hash)
}
const menu = document.querySelector('#menu')
const nav = document.querySelector('#navigation')
const mobile = matchMedia('(max-width:900px)')
function setMenu(open) {
  menu.hidden = !mobile.matches
  nav.hidden = mobile.matches && !open
  menu.setAttribute('aria-expanded',String(open))
  menu.querySelector('span').textContent = open ? '−' : '+'
}
setMenu(false)
mobile.addEventListener('change',()=>setMenu(false))
menu.onclick = () => setMenu(nav.hidden)
nav.onclick = () => setMenu(false)
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && mobile.matches && !nav.hidden){setMenu(false);menu.focus()}
})
document.addEventListener('click',e=>{if(!e.target.closest('header') && mobile.matches)setMenu(false)})
const printButton=document.querySelector('.print')
if(printButton){printButton.hidden=false;printButton.onclick=()=>window.print()}
const filters=document.querySelector('.filters')
if(filters){
  filters.hidden=false
  filters.onclick=e=>{
    if(!e.target.matches('button'))return
    const choice=e.target.textContent
    for(const button of filters.children)button.setAttribute('aria-pressed',String(button===e.target))
    let count=0
    for(const row of document.querySelectorAll('[data-category]')){
      row.hidden=choice!=='All' && choice!==row.dataset.category
      if(!row.hidden)count++
    }
    filters.nextElementSibling.textContent=count+(count===1?' article':' articles')
  }
}
const form=document.querySelector('form')
if(form){
  form.hidden=false
  form.onsubmit=e=>{
    e.preventDefault()
    const data=Object.fromEntries(new FormData(form))
    const body=[data.details,'',data.person,data.org,data.email].filter(v=>v.trim()).join('\r\n')
    const mail=document.querySelector('.contact-area a').href
    form.querySelector('[role=status]').textContent='Send the draft from your email app. If it didn’t open, email '+mail.slice(7)+' directly.'
    location.href=mail+'?subject='+encodeURIComponent(data.topic)+'&body='+encodeURIComponent(body)
  }
}
const art=document.querySelector('.art img')
if(art){
  const hero=document.querySelector('.stage')
  const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)')
  hero.onpointermove=e=>{
    if(!motion.matches)return
    const r=hero.getBoundingClientRect()
    art.style.transform='rotate('+(13+((e.clientX-r.left)/r.width-.5)*9)+'deg) translateY('+((e.clientY-r.top)/r.height-.5)*12+'px)'
  }
  hero.onpointerleave=()=>art.style.transform=''
}
document.addEventListener('focusin',e=>{
  if(mobile.matches && !e.target.closest('header'))setMenu(false)
})

const viewer = document.querySelector('.work + dialog')
if(viewer && viewer.showModal){
  const container=viewer.querySelector('.embed')
  const external=viewer.querySelector('.external-study')
  for(const link of document.querySelectorAll('.project .launch')){
    link.setAttribute('aria-haspopup','dialog')
    link.addEventListener('click',event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return
      event.preventDefault()
      const name=link.closest('.project').querySelector('h2').textContent
      const live=link.hasAttribute('data-live')
      const prototype=link.hasAttribute('data-prototype')
      const label=prototype?'WEB.mil · Independent prototype':name+(live?' · Live website':' · Case study')
      viewer.querySelector('strong').textContent=label
      external.href=link.href
      const frame=document.createElement('iframe')
      frame.title=label
      frame.referrerPolicy='no-referrer'
      frame.sandbox='allow-scripts allow-same-origin'
      if(link.closest('#webmil')){
        frame.addEventListener('load',()=>{
          try{
            const url=new URL(frame.contentWindow.location.href)
            if(url.origin!==location.origin)return
            external.href=url.href
            const demo=url.pathname.startsWith('/concepts/webmil/')
            const heading=demo?'WEB.mil · Independent prototype':'WEB.mil · Case study'
            viewer.querySelector('strong').textContent=frame.title=heading
            if(!demo){
              frame.contentDocument.querySelector('[data-return]')?.addEventListener('click',e=>{
                if(!e.metaKey&&!e.ctrlKey){e.preventDefault();viewer.close()}
              })
            }
          }catch{/* An external destination may block access. */}
        })
        frame.sandbox.add('allow-modals')
      }
      if(!live)frame.sandbox.add('allow-popups','allow-popups-to-escape-sandbox')
      frame.src=link.href
      container.replaceChildren(frame)
      viewer.showModal()
    })
  }
  viewer.querySelector('.viewer-bar button').onclick=()=>viewer.close()
  viewer.onclose=()=>container.replaceChildren()
}
