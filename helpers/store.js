'use strict';

const APP_STORAGE_KEY='secretariat-financial-portal:v1';

function createDefaultState(){
  const today=getTodayJalaliString();
  const letters=[
    {
      id:'L-1403-001',
      letterNumber:'۱۴۰۳/۱/۱',
      letterDateSh:today,
      letterType:'inbound',
      subject:'درخواست پرداخت پیش‌پرداخت قرارداد عمرانی',
      sender:'واحد پروژه‌های عمرانی',
      receiver:'دبیرخانه مالی',
      financialType:'payment-request',
      caseId:'C-1403-001'
    },
    {
      id:'L-1403-002',
      letterNumber:'۱۴۰۳/۱/۲',
      letterDateSh:today,
      letterType:'inbound',
      subject:'ارسال صورت وضعیت موقت',
      sender:'واحد تدارکات',
      receiver:'دبیرخانه مالی',
      financialType:'contract-payment',
      caseId:'C-1403-002'
    }
  ];
  const cases=[
    {
      id:'C-1403-001',
      caseNumber:'۱۴۰۳-۱-پرداخت-۱',
      caseType:'payment-request',
      status:'CREATED_AT_REGISTRY',
      requestingUnit:'واحد پروژه‌های عمرانی',
      amount:1200000000,
      createdAtSh:today,
      updatedAtSh:today,
      letters:['L-1403-001'],
      checklistSummary:{ total:5, done:2, pending:3 }
    },
    {
      id:'C-1403-002',
      caseNumber:'۱۴۰۳-۱-قرارداد-۱',
      caseType:'contract-payment',
      status:'IN_CREDITS_UNIT',
      requestingUnit:'واحد تدارکات',
      amount:850000000,
      createdAtSh:today,
      updatedAtSh:today,
      letters:['L-1403-002'],
      checklistSummary:{ total:6, done:4, pending:2 }
    }
  ];
  const tasks=[
    {
      id:'T-1',
      caseId:'C-1403-001',
      title:'تکمیل اطلاعات اولیه پرونده',
      assignedRole:'requesting-unit',
      status:'pending',
      dueDateSh:today,
      priority:'high'
    },
    {
      id:'T-2',
      caseId:'C-1403-002',
      title:'بررسی تأمین اعتبار',
      assignedRole:'credits-officer',
      status:'in-progress',
      dueDateSh:today,
      priority:'normal'
    },
    {
      id:'T-3',
      caseId:'C-1403-002',
      title:'ثبت سند حسابداری',
      assignedRole:'accounting-clerk',
      status:'pending',
      dueDateSh:today,
      priority:'normal'
    }
  ];
  return {
    _version:1,
    auth:{ user:null },
    ui:{ sidebarOpen:true, theme:'dark' },
    letters:letters,
    cases:cases,
    tasks:tasks,
    audit:[]
  };
}

function safeLoadState(){
  try{
    if(typeof localStorage==='undefined'){ return null; }
    const raw=localStorage.getItem(APP_STORAGE_KEY);
    if(!raw){ return null; }
    const parsed=JSON.parse(raw);
    if(!parsed || typeof parsed !== 'object'){ return null; }
    return parsed;
  }catch(e){
    console.error('load state error',e);
    return null;
  }
}

function safeSaveState(state){
  try{
    if(typeof localStorage==='undefined'){ return; }
    const raw=JSON.stringify(state);
    localStorage.setItem(APP_STORAGE_KEY,raw);
  }catch(e){
    console.error('save state error',e);
  }
}

function getTodayJalaliString(){
  try{
    const now=new Date();
    const fa=now.toLocaleDateString('fa-IR-u-ca-persian');
    return fa;
  }catch(e){
    return '۱۴۰۳/۰۱/۰۱';
  }
}

const AppStore=(function(){
  let state=(function(){
    const loaded=safeLoadState();
    if(!loaded){
      return createDefaultState();
    }
    if(!loaded.ui){
      loaded.ui={ sidebarOpen:true, theme:'dark' };
    }else if(!loaded.ui.theme){
      loaded.ui.theme='dark';
    }
    return loaded;
  })();

  const listeners=new Set();

  function notify(){
    safeSaveState(state);
    listeners.forEach(function(listener){ listener(state); });
  }

  function setState(updater){
    const next=typeof updater==='function' ? updater(state) : updater;
    state=next;
    notify();
  }

  function login(user){
    setState(function(prev){
      const next={
        ...prev,
        auth:{ user:user }
      };
      next.audit=[
        {
          id:'AUD-'+Date.now(),
          ts:new Date().toISOString(),
          actorRole:user.role,
          actorName:user.displayName,
          message:'ورود کاربر به سامانه',
          entityType:'auth',
          entityId:user.id || user.username || ''
        },
        ...prev.audit
      ];
      return next;
    });
  }

  function logout(){
    const currentUser=state.auth && state.auth.user;
    setState(function(prev){
      const next={
        ...prev,
        auth:{ user:null }
      };
      if(currentUser){
        next.audit=[
          {
            id:'AUD-'+Date.now(),
            ts:new Date().toISOString(),
            actorRole:currentUser.role,
            actorName:currentUser.displayName,
            message:'خروج کاربر از سامانه',
            entityType:'auth',
            entityId:currentUser.id || currentUser.username || ''
          },
          ...prev.audit
        ];
      }
      return next;
    });
  }

  function setTheme(theme){
    if(theme!=='dark' && theme!=='light'){ return; }
    setState(function(prev){
      const next={
        ...prev,
        ui:{
          ...(prev.ui || {}),
          theme:theme
        }
      };
      return next;
    });
  }

  function addLetter(input,actor){
    setState(function(prev){
      const id='L-'+Date.now();
      const letter={
        id:id,
        letterNumber:input.letterNumber || '',
        letterDateSh:input.letterDateSh || getTodayJalaliString(),
        letterType:input.letterType || 'inbound',
        subject:input.subject || '',
        sender:input.sender || '',
        receiver:input.receiver || '',
        financialType:input.financialType || '',
        caseId:input.caseId || null
      };
      const next={
        ...prev,
        letters:[letter, ...prev.letters]
      };
      if(actor){
        next.audit=[
          {
            id:'AUD-'+Date.now(),
            ts:new Date().toISOString(),
            actorRole:actor.role,
            actorName:actor.displayName,
            message:'ثبت نامه مالی جدید',
            entityType:'letter',
            entityId:id
          },
          ...prev.audit
        ];
      }
      return next;
    });
  }

  function addCase(input,actor){
    setState(function(prev){
      const id='C-'+Date.now();
      const today=getTodayJalaliString();
      const caseItem={
        id:id,
        caseNumber:input.caseNumber || id,
        caseType:input.caseType || 'payment-request',
        status:input.status || 'CREATED_AT_REGISTRY',
        requestingUnit:input.requestingUnit || '',
        amount:input.amount || 0,
        createdAtSh:today,
        updatedAtSh:today,
        letters:input.letters || [],
        checklistSummary:input.checklistSummary || { total:0, done:0, pending:0 }
      };
      const next={
        ...prev,
        cases:[caseItem, ...prev.cases]
      };
      if(actor){
        next.audit=[
          {
            id:'AUD-'+Date.now(),
            ts:new Date().toISOString(),
            actorRole:actor.role,
            actorName:actor.displayName,
            message:'ایجاد پرونده مالی جدید',
            entityType:'case',
            entityId:id
          },
          ...prev.audit
        ];
      }
      return next;
    });
  }

  function addTask(input,actor){
    setState(function(prev){
      const id='T-'+Date.now();
      const today=getTodayJalaliString();
      const task={
        id:id,
        caseId:input.caseId || null,
        title:input.title || '',
        assignedRole:input.assignedRole || '',
        status:input.status || 'pending',
        dueDateSh:input.dueDateSh || today,
        priority:input.priority || 'normal'
      };
      const next={
        ...prev,
        tasks:[task, ...prev.tasks]
      };
      if(actor){
        next.audit=[
          {
            id:'AUD-'+Date.now(),
            ts:new Date().toISOString(),
            actorRole:actor.role,
            actorName:actor.displayName,
            message:'ایجاد کار جدید در گردش کار',
            entityType:'task',
            entityId:id
          },
          ...prev.audit
        ];
      }
      return next;
    });
  }

  function completeTask(taskId,actor){
    setState(function(prev){
      const nextTasks=prev.tasks.map(function(t){
        if(t.id===taskId){
          return { ...t, status:'done' };
        }
        return t;
      });
      const next={
        ...prev,
        tasks:nextTasks
      };
      if(actor){
        next.audit=[
          {
            id:'AUD-'+Date.now(),
            ts:new Date().toISOString(),
            actorRole:actor.role,
            actorName:actor.displayName,
            message:'تکمیل کار در گردش کار',
            entityType:'task',
            entityId:taskId
          },
          ...prev.audit
        ];
      }
      return next;
    });
  }

  function subscribe(listener){
    listeners.add(listener);
    return function(){ listeners.delete(listener); };
  }

  return {
    getState:function(){ return state; },
    setState:setState,
    subscribe:subscribe,
    login:login,
    logout:logout,
    setTheme:setTheme,
    addLetter:addLetter,
    addCase:addCase,
    addTask:addTask,
    completeTask:completeTask,
    getTodayJalaliString:getTodayJalaliString
  };
})();
