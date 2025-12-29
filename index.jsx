function Layout(props){
  const { currentUser, route, onNavigate, onLogout, theme, onToggleTheme, children } = props;
  const [sidebarOpen,setSidebarOpen]=React.useState(true);

  function handleToggleSidebar(){
    setSidebarOpen(function(prev){ return !prev; });
  }

  return (
    <div className='flex flex-col min-h-screen'>
      <Topbar
        currentUser={currentUser}
        onToggleSidebar={handleToggleSidebar}
        onLogout={onLogout}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
      <div className='flex flex-1 overflow-hidden'>
        <Sidebar
          open={sidebarOpen}
          route={route}
          currentUser={currentUser}
          onNavigate={onNavigate}
        />
        <main className='flex-1 overflow-y-auto px-4 pb-6 pt-4 md:px-8 md:pt-6'>
          {children}
        </main>
      </div>
    </div>
  );
}

function App(){
  const [storeState,setStoreState]=React.useState(AppStore.getState());
  const [route,setRoute]=React.useState(getCurrentRoute());

  React.useEffect(function(){
    const unsubscribe=AppStore.subscribe(function(next){ setStoreState(next); });
    return unsubscribe;
  },[]);

  React.useEffect(function(){
    function handleHashChange(){ setRoute(getCurrentRoute()); }
    window.addEventListener('hashchange',handleHashChange);
    return function(){ window.removeEventListener('hashchange',handleHashChange); };
  },[]);

  const user=storeState.auth && storeState.auth.user;
  const theme=(storeState.ui && storeState.ui.theme) || 'dark';

  React.useEffect(function(){
    if(typeof document==='undefined'){ return; }
    const root=document.documentElement;
    if(!root){ return; }
    root.classList.remove('theme-dark','theme-light');
    root.classList.add(theme==='light' ? 'theme-light' : 'theme-dark');
  },[theme]);

  function handleLogin(userInfo){
    AppStore.login(userInfo);
  }

  function handleLogout(){
    AppStore.logout();
  }

  function handleToggleTheme(){
    const nextTheme=theme==='dark' ? 'light' : 'dark';
    AppStore.setTheme(nextTheme);
  }

  const appShellClassDark='min-h-screen bg-slate-950 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-900 text-slate-50';
  const appShellClassLight='min-h-screen bg-slate-100 bg-gradient-to-br from-slate-50 via-slate-100 to-emerald-100 text-slate-900';
  const shellClass=theme==='light' ? appShellClassLight : appShellClassDark;

  if(!user){
    return (
      <div className={shellClass + ' flex items-center justify-center'}>
        <div className='w-full max-w-md px-4'>
          <LoginPage onLogin={handleLogin} />
        </div>
      </div>
    );
  }

  return (
    <div className={shellClass}>
      <Layout
        currentUser={user}
        route={route}
        onNavigate={navigateTo}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      >
        {route === '/dashboard' && (
          <RoleDashboard state={storeState} user={user} />
        )}
        {route === '/letters' && (
          <LettersPage state={storeState} user={user} />
        )}
        {route === '/cases' && (
          <CasesPage state={storeState} user={user} />
        )}
        {route === '/tasks' && (
          <TasksPage state={storeState} user={user} />
        )}
        {route === '/audit' && (
          <AuditLogPage state={storeState} user={user} />
        )}
        {route !== '/dashboard' && route !== '/letters' && route !== '/cases' && route !== '/tasks' && route !== '/audit' && (
          <RoleDashboard state={storeState} user={user} />
        )}
      </Layout>
    </div>
  );
}

export default App;
