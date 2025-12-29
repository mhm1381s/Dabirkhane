function CasesPage(props){
  const { state, user } = props;
  const [filterStatus,setFilterStatus]=React.useState('');
  const [filterType,setFilterType]=React.useState('');
  const [showForm,setShowForm]=React.useState(false);
  const [form,setForm]=React.useState({
    caseNumber:'',
    caseType:'payment-request',
    requestingUnit:'',
    amount:''
  });

  const cases=state.cases || [];

  const filtered=cases.filter(function(item){
    if(filterStatus && item.status!==filterStatus){ return false; }
    if(filterType && item.caseType!==filterType){ return false; }
    return true;
  });

  function handleChange(field,value){
    setForm(function(prev){ return { ...prev, [field]:value }; });
  }

  function handleSubmit(event){
    event.preventDefault();
    if(!form.caseNumber.trim()){
      return;
    }
    const amountNumber=parseFloat((form.amount || '0').toString().replace(/,/g,'')) || 0;
    AppStore.addCase({
      caseNumber:form.caseNumber,
      caseType:form.caseType,
      requestingUnit:form.requestingUnit,
      amount:amountNumber
    },user);
    setForm({ caseNumber:'', caseType:form.caseType, requestingUnit:'', amount:'' });
    setShowForm(false);
  }

  function mapStatusLabel(status){
    switch(status){
      case 'CREATED_AT_REGISTRY': return 'ایجاد شده در دبیرخانه';
      case 'WAITING_FOR_REQUESTING_UNIT': return 'در انتظار تکمیل اطلاعات';
      case 'INITIAL_CHECK_BY_REGISTRY': return 'در حال بررسی اولیه دبیرخانه';
      case 'IN_CREDITS_UNIT': return 'در حال بررسی اعتبارات';
      case 'IN_ACCOUNTING': return 'در حال ثبت سند حسابداری';
      case 'IN_DEPOSITS': return 'در حال ثبت در سپرده‌ها';
      case 'IN_GUARANTEES': return 'در حال ثبت در تضمین‌ها';
      case 'WAITING_FOR_CHIEF_ACCOUNTANT_APPROVAL': return 'در انتظار تأیید ذیحساب';
      case 'APPROVED_AND_CLOSED': return 'تأیید و مختومه شده';
      case 'RETURNED_WITH_ISSUES': return 'عودت شده با ایراد';
      case 'ERROR_FROM_UPSTREAM_SYSTEM': return 'خطا از سامانه بالادستی';
      case 'UNDER_ADJUSTMENT': return 'در حال تنظیم و اصلاح';
      case 'ARCHIVED': return 'بایگانی شده';
      default: return status || '-';
    }
  }

  return (
    <div className='space-y-4'>
      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
        <div className='flex flex-col gap-1'>
          <h2 className='text-base font-semibold text-slate-50'>پرونده‌های مالی</h2>
          <p className='text-[11px] text-slate-300'>شناسنامه پرونده‌های مالی، وضعیت گردش کار و اتصال آن‌ها به نامه‌ها و اسناد مالی.</p>
        </div>
        <div className='flex items-center gap-2'>
          <select
            className='rounded-xl border border-slate-700/80 bg-slate-900/80 px-2 py-1.5 text-[11px] text-slate-50 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
            value={filterStatus}
            onChange={function(e){ setFilterStatus(e.target.value); }}
          >
            <option value=''>همه وضعیت‌ها</option>
            <option value='CREATED_AT_REGISTRY'>ایجاد شده در دبیرخانه</option>
            <option value='IN_CREDITS_UNIT'>در حال بررسی اعتبارات</option>
            <option value='IN_ACCOUNTING'>در حال ثبت سند حسابداری</option>
            <option value='WAITING_FOR_CHIEF_ACCOUNTANT_APPROVAL'>در انتظار تأیید ذیحساب</option>
            <option value='APPROVED_AND_CLOSED'>تأیید و مختومه</option>
          </select>
          <select
            className='rounded-xl border border-slate-700/80 bg-slate-900/80 px-2 py-1.5 text-[11px] text-slate-50 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
            value={filterType}
            onChange={function(e){ setFilterType(e.target.value); }}
          >
            <option value=''>همه نوع پرونده</option>
            <option value='payment-request'>درخواست پرداخت</option>
            <option value='contract-payment'>پرداخت قرارداد</option>
            <option value='prepayment'>پیش‌پرداخت</option>
            <option value='bank-reconciliation'>مغایرت بانکی</option>
            <option value='deposit'>سپرده</option>
            <option value='guarantee'>تضمین</option>
          </select>
          <button
            type='button'
            onClick={function(){ setShowForm(function(prev){ return !prev; }); }}
            className='inline-flex items-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-3 py-1.5 text-[12px] font-semibold text-slate-900 shadow-soft focus:outline-none focus:ring-2 focus:ring-emerald-400/80'
          >
            <span className='material-icons text-[18px] ml-1'>add</span>
            ایجاد پرونده جدید
          </button>
        </div>
      </div>
      {showForm && (
        <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft p-4'>
          <h3 className='text-[13px] font-semibold text-slate-50 mb-3'>فرم ایجاد پرونده مالی</h3>
          <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]'>
            <div className='space-y-1'>
              <label className='block text-slate-200'>شماره پرونده</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.caseNumber}
                onChange={function(e){ handleChange('caseNumber',e.target.value); }}
              />
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>نوع پرونده</label>
              <select
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.caseType}
                onChange={function(e){ handleChange('caseType',e.target.value); }}
              >
                <option value='payment-request'>درخواست پرداخت</option>
                <option value='contract-payment'>پرداخت قرارداد</option>
                <option value='prepayment'>پیش‌پرداخت</option>
                <option value='bank-reconciliation'>مغایرت بانکی</option>
                <option value='deposit'>سپرده</option>
                <option value='guarantee'>تضمین</option>
              </select>
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>واحد متقاضی</label>
              <input
                type='text'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.requestingUnit}
                onChange={function(e){ handleChange('requestingUnit',e.target.value); }}
              />
            </div>
            <div className='space-y-1'>
              <label className='block text-slate-200'>مبلغ تقریبی (ریال)</label>
              <input
                type='number'
                min='0'
                className='w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/80 focus:border-emerald-500/80'
                value={form.amount}
                onChange={function(e){ handleChange('amount',e.target.value); }}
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
                ثبت پرونده
              </button>
            </div>
          </form>
        </div>
      )}
      <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft p-4'>
        <div className='flex items-center justify-between mb-3'>
          <div className='flex items-center gap-2'>
            <span className='material-icons text-[18px] text-emerald-300'>folder_open</span>
            <h3 className='text-[13px] font-semibold text-slate-50'>لیست پرونده‌ها</h3>
          </div>
          <span className='text-[11px] text-slate-400'>تعداد: {filtered.length}</span>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full text-[11px] text-slate-100'>
            <thead>
              <tr className='text-slate-300 border-b border-slate-700/70'>
                <th className='py-2 text-right font-medium'>شماره پرونده</th>
                <th className='py-2 text-right font-medium'>نوع پرونده</th>
                <th className='py-2 text-right font-medium'>واحد متقاضی</th>
                <th className='py-2 text-right font-medium'>مبلغ</th>
                <th className='py-2 text-right font-medium'>وضعیت</th>
                <th className='py-2 text-right font-medium'>چک‌ لیست</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className='py-4 text-center text-slate-400'>
                    پرونده‌ای مطابق فیلترها یافت نشد.
                  </td>
                </tr>
              )}
              {filtered.map(function(item){
                const checklist=item.checklistSummary || { total:0, done:0, pending:0 };
                return (
                  <tr key={item.id} className='border-b border-slate-800/60 last:border-b-0'>
                    <td className='py-2'>{item.caseNumber}</td>
                    <td className='py-2'>{mapCaseTypeLabel(item.caseType)}</td>
                    <td className='py-2'>{item.requestingUnit}</td>
                    <td className='py-2'>{item.amount}</td>
                    <td className='py-2'>
                      <span className='inline-flex items-center rounded-full px-2 py-0.5 text-[10px] border border-slate-500/80 bg-slate-800/80 text-slate-100'>
                        {mapStatusLabel(item.status)}
                      </span>
                    </td>
                    <td className='py-2 text-[10px] text-slate-300'>
                      {checklist.done}/{checklist.total} انجام شده
                    </td>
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

function mapCaseTypeLabel(caseType){
  switch(caseType){
    case 'payment-request': return 'درخواست پرداخت';
    case 'contract-payment': return 'پرداخت قرارداد';
    case 'prepayment': return 'پیش‌پرداخت';
    case 'bank-reconciliation': return 'مغایرت بانکی';
    case 'deposit': return 'سپرده';
    case 'guarantee': return 'تضمین';
    default: return caseType || '-';
  }
}
