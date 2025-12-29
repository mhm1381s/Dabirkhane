'use strict';

function getCurrentRoute(){
  if(typeof window==='undefined'){
    return '/dashboard';
  }
  let hash=window.location.hash || '#/dashboard';
  if(hash.charAt(0)!=='#'){
    hash='#'+hash;
  }
  let path=hash.slice(1);
  if(!path){
    return '/dashboard';
  }
  if(path.charAt(0)!=='/'){
    path='/'+path;
  }
  return path;
}

function navigateTo(path){
  if(typeof window==='undefined'){
    return;
  }
  let target=path || '/dashboard';
  if(target.charAt(0)!=='/'){
    target='/'+target;
  }
  const targetHash='#'+target;
  if(window.location.hash===targetHash){
    return;
  }
  window.location.hash=targetHash;
}
