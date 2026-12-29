(()=>{
 const project=document.getElementById('webmil')
 const story=project.querySelector('details')
 const toggle=project.querySelector('.study-jump')
 const choices=story.querySelector('.wm-choices')
 const image=story.querySelector('img')
 const caption=story.querySelector('figcaption')
 const link=story.querySelector('.simple')
 const pages={
  request:[image.alt,caption.textContent,'New-Site-Request/','Try the request page'],
  contact:['Contact page with a demonstration form and support links','I gave the form more space and kept helpful links beside it for people who can find an answer without writing a message.','Contact/','Try the contact page'],
  home:['Homepage showing New Site Request and Explore services','I put the request link beside the service overview so a team can start immediately or check what hosting includes first.','','Try the homepage']
 }
 const button=document.createElement('button')
 button.type='button'
 button.className='study-jump'
 button.setAttribute('aria-controls',story.id)
 toggle.replaceWith(button)
 function sync(){
  button.setAttribute('aria-expanded',String(story.open))
  button.innerHTML=story.open?'Close preview <span aria-hidden="true">↑</span>':'Quick look <span aria-hidden="true">↓</span>'
 }
 button.onclick=()=>{story.open=!story.open;sync()}
 story.ontoggle=sync
 if(location.hash==='#webmil-study')story.open=true
 sync()
 project.classList.add('enhanced')
 choices.hidden=false
 for(const choice of choices.children)choice.onclick=()=>{
  const key=choice.dataset.page
  if(choice.getAttribute('aria-pressed')==='true')return
  const [alt,copy,path,title]=pages[key]
  for(const item of choices.children)item.setAttribute('aria-pressed',String(item===choice))
  image.alt=alt
  image.src='images/webmil-'+key+'.jpg'
  caption.textContent=copy
  link.href='concepts/webmil/'+path
  link.firstChild.nodeValue=title+' '
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)image.animate?.([{opacity:.55},{opacity:1}],{duration:190})
 }
})()
