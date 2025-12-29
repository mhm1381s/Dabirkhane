if(typeof window!=='undefined'){
  window.tailwind=window.tailwind || {};
  window.tailwind.config={
    darkMode:'class',
    theme:{
      extend:{
        colors:{
          primary:'#0f766e',
          'primary-soft':'rgba(15,118,110,0.12)',
          'surface-glass':'rgba(15,23,42,0.8)',
          'border-soft':'rgba(148,163,184,0.6)'
        },
        boxShadow:{
          soft:'0 18px 45px rgba(15,23,42,0.55)'
        },
        borderRadius:{
          xl:'1rem',
          '2xl':'1.5rem'
        }
      }
    }
  };
}
