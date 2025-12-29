function Topbar(props){
  const { currentUser, onToggleSidebar, onLogout, theme, onToggleTheme } = props;
  const displayName=currentUser && currentUser.displayName ? currentUser.displayName : 'کاربر';
  const roleLabel=currentUser && currentUser.roleLabel ? currentUser.roleLabel : '';
  const themeIcon = theme === 'dark' ? 'light_mode' : 'dark_mode';
  return (
    <header className='sticky top-0 z-30 backdrop-blur bg-slate-900/70 border-b border-slate-700/60 text-slate-50'>
      <div className='flex items-center justify-between px-6 py-3 md:px-8'>
        <div className='flex items-center gap-3'>
          <button
            type='button'
            onClick={onToggleSidebar}
            className='inline-flex items-center justify-center rounded-full bg-slate-800/80 hover:bg-slate-700/80 p-2.5 shadow-soft focus:outline-none focus:ring focus:ring-emerald-500/60'
            aria-label='باز و بسته کردن منو'
          >
            <span className='material-icons text-xl'>menu</span>
          </button>
          <div className='flex flex-col gap-1'>
            <div className='flex items-center gap-2'>
              <span className='text-base font-semibold tracking-tight'>پرتال دبیرخانه مالی</span>
              <span className='inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/40'>نسخه نمایشی</span>
            </div>
            <span className='text-xs text-slate-300/80'>هماهنگ‌کننده مکاتبات، پرونده‌های مالی و گردش کار بین واحدها</span>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <button
            type='button'
            className='relative inline-flex items-center justify-center rounded-full bg-slate-800/80 hover:bg-slate-700/80 p-2.5 focus:outline-none focus:ring focus:ring-emerald-500/60'
            aria-label='اعلان‌ها'
          >
            <span className='material-icons text-xl'>notifications</span>
            <span className='absolute -top-0.5 -left-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-soft'></span>
          </button>
          <button
            type='button'
            onClick={onToggleTheme}
            className='inline-flex items-center justify-center rounded-full bg-slate-800/80 hover:bg-slate-700/80 p-2.5 shadow-soft focus:outline-none focus:ring focus:ring-emerald-500/60'
            aria-label='تغییر تم'
          >
            <span className='material-icons text-xl'>{themeIcon}</span>
          </button>
          <div className='flex items-center gap-2.5 rounded-full bg-slate-800/80 px-4 py-2 border border-slate-700/70 shadow-soft'>
            <div className='flex flex-col text-right'>
              <span className='text-sm font-semibold leading-tight'>{displayName}</span>
              {roleLabel && (
                <span className='text-xs text-slate-300/90'>{roleLabel}</span>
              )}
            </div>
            <button
              type='button'
              onClick={onLogout}
              className='logout-btn inline-flex items-center justify-center rounded-full bg-slate-900/80 hover:bg-red-600/80 px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring focus:ring-red-500/60 transition-all duration-200'
            >
              <span className='material-icons text-base ml-1'>logout</span>
              خروج
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}