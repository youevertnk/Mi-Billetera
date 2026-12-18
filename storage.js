(function(){
  const DB_NAME='cuenta-clara-db';
  const DB_VERSION=1;
  const STORE='app-state';
  const openDb=()=>new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
  const read=async key=>{const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readonly');const req=tx.objectStore(STORE).get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})};
  const write=async(key,value)=>{const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(value,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})};
  window.cuentaClaraStorage={
    async restore(){try{return await read('state')}catch(e){return null}},
    async save(state){try{await write('state',{...state,savedAt:new Date().toISOString(),schemaVersion:1})}catch(e){console.warn('Almacenamiento local no disponible',e)}},
    async info(){try{const state=await read('state');return {savedAt:state?.savedAt||null,movementCount:state?.movements?.length||0}}catch(e){return {savedAt:null,movementCount:0}}}
  };
  try{navigator.storage?.persist?.()}catch(e){}
})();
