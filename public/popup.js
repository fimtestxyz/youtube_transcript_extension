;(function(){
  const meta = document.getElementById('meta')
  const ctrl = document.getElementById('ctrl')
  const alt = document.getElementById('alt')
  const shift = document.getElementById('shift')
  const key = document.getElementById('key')
  const save = document.getElementById('save')

  function normalizeKey(k){
    if(!k) return ''
    return String(k).trim().toUpperCase()
  }

  chrome.storage.sync.get({ shortcut: { meta: true, ctrl: false, alt: false, shift: false, code: 'KeyI' } }, function(items){
    const s = items.shortcut || {}
    meta.checked = !!s.meta
    ctrl.checked = !!s.ctrl
    alt.checked = !!s.alt
    shift.checked = !!s.shift
    key.value = s.code && s.code.startsWith('Key') ? s.code.slice(3) : 'I'
  })

  save.addEventListener('click', function(){
    const k = normalizeKey(key.value)
    if(!k || k.length !== 1){
      alert('Enter a single letter, e.g., I')
      return
    }
    const code = 'Key' + k
    const shortcut = { meta: !!meta.checked, ctrl: !!ctrl.checked, alt: !!alt.checked, shift: !!shift.checked, code }
    chrome.storage.sync.set({ shortcut })
  })
})()

