(function(){
  if(!window.Tesseract)return;
  const original=window.Tesseract.recognize;
  window.Tesseract.recognize=(image,lang,options={})=>original(image,lang,{workerPath:'./tesseract/worker.min.js',corePath:'./tesseract/tesseract-core.wasm.js',langPath:'./tesseract/lang-data',gzip:true,...options});
})();
