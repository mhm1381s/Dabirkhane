function Sidebar(props){
  const { open, route, onNavigate, currentUser } = props;
  const menuItems=[
    { key:'/dashboard', icon:'space_dashboard', label:'داشبورد' },
    { key:'/letters', icon:'mark_email_unread', label:'نامه‌ها و مکاتبات مالی' },
    { key:'/cases', icon:'folder_shared', label:'پرونده‌های مالی' },
    { key:'/tasks', icon:'assignment_turned_in', label:'کارها و وظایف من' },
    { key:'/audit', icon:'manage_search', label:'گزارش گردش و ممیزی' }
  ];
  return (
    <aside
      className={
        'transition-all duration-300 ease-out hidden md:flex flex-col border-l border-slate-800/80 bg-slate-950/70 backdrop-blur ' +
        (open ? 'w-72' : 'w-0 md:w-20')
      }
    >
      <div className='flex-1 overflow-y-auto pt-4 pb-5 px-3'>
        <nav className='space-y-1.5'>
          {menuItems.map(function(item){
            const active=route===item.key;
            return (
              <button
                key={item.key}
                type='button'
                onClick={function(){ onNavigate(item.key); }}
                className={
                  'group flex w-full items-center gap-2.5 rounded-xl px-4 py-2.5 text-right text-sm font-medium transition-all duration-200 ' +
                  (active
                    ? 'bg-emerald-500/30 text-emerald-100 shadow-lg border-2 border-emerald-400/60 scale-105'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-emerald-100 border border-transparent hover:scale-102')
                }
              >
                <span className={'material-icons text-xl transition-all ' + (active ? 'text-emerald-200' : '')}>
                  {item.icon}
                </span>
                {open && (
                  <span className={'flex-1 truncate ' + (active ? 'font-semibold' : '')}>{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}