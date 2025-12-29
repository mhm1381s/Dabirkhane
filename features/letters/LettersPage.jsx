function LettersPage(props){
  const { state, user } = props;
  const [filterText,setFilterText]=React.useState('');
  const [showForm,setShowForm]=React.useState(false);
  const [form,setForm]=React.useState({
    letterNumber:'',
    letterDateSh:AppStore.getTodayJalaliString(),
    letterType:'inbound',
    subject:'',
    sender:'',
    receiver:'',
    financialType:''
  });

  const letters=state.letters || [];

  const filtered=letters.filter(function(letter){
    if(!filterText.trim()) return true;
    const text=filterText.trim();
    return (
      (letter.subject && letter.subject.indexOf(text)!==-1) ||
      (letter.letterNumber && letter.letterNumber.indexOf(text)!==-1) ||
      (letter.sender && letter.sender.indexOf(text)!==-1) ||
      (letter.receiver && letter.receiver.indexOf(text)!==-1)
    );
  });

  function handleChange(field,value){
    setForm(function(prev){
      return { ...prev, [field]:value };
    });
  }

  function handleSubmit(event){
    event.preventDefault();
    if(!form.subject.trim()){
      return;
    }
    AppStore.addLetter(form,user);
    setForm({
      letterNumber:'',
      letterDateSh:AppStore.getTodayJalaliString(),
      letterType:form.letterType,
      subject:'',
      sender:'',
      receiver:'',
      financialType:form.financialType
    });
    setShowForm(false);
  }

  return (
    <div className='space-y-4'>
      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
        <div className='flex flex-col gap-1'>
          <h2 className='text-base font-semibold text-slate-50'>نامه‌ها و مکاتبات مالی</h2>
          <p className='text-[11px] text-slate-300'>ثبت و جستجوی نامه‌های وارده، صادره و داخلی مرتبط با پرونده‌های مالی.</p>
        </div>
        <div className='flex items-center gap-2'>
          <div className='relative'>
            <span className='material-icons text-[16px] text-slate-400 absolute left-2 top-1/2 -translate-y-1/2'>search</span>
            <input
              type='text'
              className='w-40 md:w-56 rounded-xl border border-slate-700/80 bg-slate-900/80 pl-2 pr-8 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
              placeholder='جستجو بر اساس موضوع، شماره یا فرستنده'
              value={filterText}
              onChange={function(e){ setFilterText(e.target.value); }}
            />
          </div>
          <button
            type='button'
            onClick={function(){ setShowForm(function(prev){ return !prev; }); }}
            className='inline-flex items-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3 py-1.5 text-[12px] font-semibold text-slate-900 shadow-soft focus:outline-none focus:ring-2 focus:ring-emerald-400/80'
          >
            <span className='material-icons text-[18px] ml-1'>add</span>
            ثبت نامه جدید
          </button>
        </div>
      </div>
      {showForm && (
        <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft p-4'>
          <h3 className='text-[13px] font-semibold text-slate-50 mb-3'>فرم ثبت نامه مالی</h3>
          <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]'>
            <div className='space-y-1'>
              <label className='block text-slate-200'>شماره نامه</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.letterNumber}
                onChange={function(e){ handleChange('letterNumber',e.target.value); }}
              />
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>تاریخ نامه (شمسی)</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                placeholder='مثلاً ۱۴۰۳/۰۱/۱۵'
                value={form.letterDateSh}
                onChange={function(e){ handleChange('letterDateSh',e.target.value); }}
              />
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>نوع نامه</label>
              <select
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.letterType}
                onChange={function(e){ handleChange('letterType',e.target.value); }}
              >
                <option value='inbound'>وارده</option>
                <option value='outbound'>صادره</option>
                <option value='internal'>داخلی</option>
              </select>
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>نوع مالی / موضوع</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                placeholder='مثلاً درخواست پرداخت، پیش‌پرداخت، تضمین، مغایرت بانکی'
                value={form.financialType}
                onChange={function(e){ handleChange('financialType',e.target.value); }}
              />
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>فرستنده</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.sender}
                onChange={function(e){ handleChange('sender',e.target.value); }}
              />
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>گیرنده</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.receiver}
                onChange={function(e){ handleChange('receiver',e.target.value); }}
              />
            </div>
            <div className='md:col-span-2 space-y-1'>
              <label className='block text-slate-200'>موضوع و خلاصه</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                placeholder='خلاصه‌ای کوتاه از موضوع نامه'
                value={form.subject}
                onChange={function(e){ handleChange('subject',e.target.value); }}
              />
            </div>
            <div className='md:col-span-2 flex items-center justify-end gap-2 pt-1'>
              <button
                type='button'
                onClick={function(){ setShowForm(false); }}
                className='inline-flex items-center rounded-xl border border-slate-600/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-200 hover:bg-slate-800/80'
              >
                انصراف
              </button>
              <button
                type='submit'
                className='inline-flex items-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-soft'
              >
                ثبت نامه
              </button>
            </div>
          </form>
        </div>
      )}
      <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft p-4'>
        <div className='flex items-center justify-between mb-3'>
          <div className='flex items-center gap-2'>
            <span className='material-icons text-[18px] text-emerald-300'>mail</span>
            <h3 className='text-[13px] font-semibold text-slate-50'>لیست نامه‌های ثبت‌شده</h3>
          </div>
          <span className='text-[11px] text-slate-400'>تعداد: {filtered.length}</span>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full text-[11px] text-slate-100'>
            <thead>
              <tr className='text-slate-300 border-b border-slate-700/70'>
                <th className='py-2 text-right font-medium'>شماره</th>
                <th className='py-2 text-right font-medium'>تاریخ</th>
                <th className='py-2 text-right font-medium'>موضوع</th>
                <th className='py-2 text-right font-medium'>فرستنده</th>
                <th className='py-2 text-right font-medium'>گیرنده</th>
                <th className='py-2 text-right font-medium'>نوع مالی</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className='py-4 text-center text-slate-400'>
                    نامه‌ای مطابق جستجو یافت نشد.
                  </td>
                </tr>
              )}
              {filtered.map(function(letter){
                return (
                  <tr key={letter.id} className='border-b border-slate-800/60 last:border-b-0'>
                    <td className='py-2'>{letter.letterNumber || '-'}</td>
                    <td className='py-2'>{letter.letterDateSh}</td>
                    <td className='py-2'>{letter.subject}</td>
                    <td className='py-2'>{letter.sender}</td>
                    <td className='py-2'>{letter.receiver}</td>
                    <td className='py-2'>{letter.financialType}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
