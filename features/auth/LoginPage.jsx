function LoginPage(props){
  const { onLogin } = props;
  const [username,setUsername]=React.useState('');
  const [role,setRole]=React.useState('secretariat-clerk');
  const [officeName,setOfficeName]=React.useState('دفتر مرکزی');
  const [error,setError]=React.useState('');

  const roles=[
    { value:'secretariat-clerk', label:'کاربر دبیرخانه مالی' },
    { value:'requesting-unit', label:'کاربر واحد متقاضی' },
    { value:'credits-officer', label:'کارشناس اعتبارات' },
    { value:'accounting-clerk', label:'متصدی ثبت سند حسابداری' },
    { value:'deposits-officer', label:'متصدی سپرده‌ها' },
    { value:'guarantees-officer', label:'متصدی تضمین‌ها' },
    { value:'adjustment-officer', label:'کارشناس تنظیم حساب' },
    { value:'chief-accountant', label:'ذیحساب / حسابدار کل' },
    { value:'office-manager', label:'مدیر مالی / رئیس دفتر' },
    { value:'system-admin', label:'مدیر سامانه مالی' },
    { value:'auditor', label:'ناظر / حسابرس داخلی' }
  ];

  function handleSubmit(event){
    event.preventDefault();
    if(!username.trim()){
      setError('نام کاربری را وارد کنید.');
      return;
    }
    if(!role){
      setError('نقش کاربری را انتخاب کنید.');
      return;
    }
    setError('');
    const roleDef=roles.find(function(r){ return r.value===role; });
    const userInfo={
      id:'U-'+Date.now(),
      username:username.trim(),
      displayName:username.trim(),
      role:role,
      roleLabel:roleDef ? roleDef.label : '',
      officeName:officeName.trim() || 'دفتر مالی'
    };
    onLogin(userInfo);
  }

  return (
    <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft px-5 py-6'>
      <div className='mb-4 text-center'>
        <h1 className='text-base font-semibold text-slate-50 mb-1'>ورود به پرتال دبیرخانه مالی</h1>
        <p className='text-[11px] text-slate-300'>برای ادامه، نقش خود را انتخاب کنید. تمام محتوای سامانه به زبان فارسی و راست‌به‌چپ است.</p>
      </div>
      <form onSubmit={handleSubmit} className='space-y-3'>
        <div className='space-y-1'>
          <label className='block text-[11px] font-medium text-slate-200 mb-0.5'>نام کاربری</label>
          <input
            type='text'
            className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[12px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
            placeholder='مثلاً کاربر مالی'
            value={username}
            onChange={function(e){ setUsername(e.target.value); }}
          />
        </div>
        <div className='space-y-1'>
          <label className='block text-[11px] font-medium text-slate-200 mb-0.5'>نقش کاربری</label>
          <select
            className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[12px] text-slate-50 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
            value={role}
            onChange={function(e){ setRole(e.target.value); }}
          >
            {roles.map(function(r){
              return (
                <option key={r.value} value={r.value}>{r.label}</option>
              );
            })}
          </select>
        </div>
        <div className='space-y-1'>
          <label className='block text-[11px] font-medium text-slate-200 mb-0.5'>نام دفتر / واحد</label>
          <input
            type='text'
            className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-[12px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
            placeholder='مثلاً دبیرخانه امور مالی'
            value={officeName}
            onChange={function(e){ setOfficeName(e.target.value); }}
          />
        </div>
        {error && (
          <div className='rounded-xl border border-red-500/60 bg-red-500/10 px-3 py-2 text-[11px] text-red-100 flex items-start gap-2'>
            <span className='material-icons text-[16px] mt-0.5'>error</span>
            <span>{error}</span>
          </div>
        )}
        <button
          type='submit'
          className='mt-2 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3 py-2 text-[13px] font-semibold text-slate-900 shadow-soft focus:outline-none focus:ring-2 focus:ring-emerald-400/80'
        >
          <span className='material-icons text-[18px] ml-1'>login</span>
          ورود به سامانه
        </button>
      </form>
    </div>
  );
}
