function RoleDashboard(props){
  const { state, user } = props;
  const allTasks=state.tasks || [];
  const allCases=state.cases || [];
  const allLetters=state.letters || [];
  const myTasks=allTasks.filter(function(t){ return t.assignedRole===user.role; });
  const openMyTasks=myTasks.filter(function(t){ return t.status!=='done'; });
  const todayTasks=openMyTasks.length;
  const createdAtRegistry=allCases.filter(function(c){ return c.status==='CREATED_AT_REGISTRY'; }).length;
  const waitingForChief=allCases.filter(function(c){ return c.status==='WAITING_FOR_CHIEF_ACCOUNTANT_APPROVAL'; }).length;
  const inCredits=allCases.filter(function(c){ return c.status==='IN_CREDITS_UNIT'; }).length;
  const totalCases=allCases.length;
  const roleIntro=getRoleIntro(user.role);
  
  const kpis=[
    {
      title:'کارهای باز من',
      value:openMyTasks.length.toString(),
      subtitle:'وظایف در انتظار اقدام',
      icon:'task_alt',
      trend:'+12%',
      trendUp:true
    },
    {
      title:'پرونده‌های تازه',
      value:createdAtRegistry.toString(),
      subtitle:'ثبت شده در دبیرخانه',
      icon:'move_to_inbox',
      trend:'-8%',
      trendUp:false
    },
    {
      title:'در تأمین اعتبار',
      value:inCredits.toString(),
      subtitle:'در حال بررسی اعتبار',
      icon:'account_balance_wallet',
      trend:'+5%',
      trendUp:true
    },
    {
      title:'انتظار تأیید',
      value:waitingForChief.toString(),
      subtitle:'نیاز به تأیید ذیحساب',
      icon:'verified',
      trend:'+3%',
      trendUp:true
    }
  ];
  
  const casesByStatus = [
    { status: 'ثبت شده', count: createdAtRegistry, color: '#8b5cf6', percentage: Math.round((createdAtRegistry/totalCases)*100) || 0 },
    { status: 'تأمین اعتبار', count: inCredits, color: '#ec4899', percentage: Math.round((inCredits/totalCases)*100) || 0 },
    { status: 'انتظار تأیید', count: waitingForChief, color: '#f59e0b', percentage: Math.round((waitingForChief/totalCases)*100) || 0 },
    { status: 'سایر', count: totalCases - createdAtRegistry - inCredits - waitingForChief, color: '#6366f1', percentage: Math.round(((totalCases - createdAtRegistry - inCredits - waitingForChief)/totalCases)*100) || 0 }
  ];

  return (
    <div className='space-y-5 p-1'>
      <div className='flex flex-col gap-2'>
        <div className='flex items-center justify-between'>
          <div>
            <h2 className='text-xl font-bold text-slate-50'>
              داشبورد {user.roleLabel || 'من'}
            </h2>
            <p className='text-sm text-slate-400 mt-1 max-w-3xl'>
              {roleIntro}
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <button className='inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 text-slate-200 text-sm border border-slate-700/50 transition-all'>
              <span className='material-icons text-base'>download</span>
              گزارش
            </button>
            <button className='inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white text-sm transition-all shadow-lg shadow-emerald-500/20'>
              <span className='material-icons text-base'>refresh</span>
              به‌روزرسانی
            </button>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {kpis.map(function(item){
          return (
            <ModernStatCard
              key={item.title}
              title={item.title}
              value={item.value}
              subtitle={item.subtitle}
              icon={item.icon}
              trend={item.trend}
              trendUp={item.trendUp}
            />
          );
        })}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
        <div className='lg:col-span-2 glass-card rounded-2xl border border-slate-700/40 bg-slate-900/60 backdrop-blur-xl shadow-2xl p-5'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 flex items-center justify-center border border-emerald-500/30'>
                <span className='material-icons text-emerald-400'>bar_chart</span>
              </div>
              <div>
                <h3 className='text-base font-bold text-slate-50'>تحلیل پرونده‌ها</h3>
                <p className='text-xs text-slate-400'>آمار و توزیع وضعیت</p>
              </div>
            </div>
            <button className='text-slate-400 hover:text-slate-200 transition-colors'>
              <span className='material-icons'>more_vert</span>
            </button>
          </div>
          
          <div className='flex items-center justify-between mb-6'>
            <div>
              <div className='text-3xl font-bold text-slate-50'>{totalCases}</div>
              <div className='text-sm text-slate-400 mt-1'>کل پرونده‌ها</div>
            </div>
            <div className='text-left'>
              <div className='inline-flex items-center gap-1 text-emerald-400 text-sm font-semibold'>
                <span className='material-icons text-base'>trending_up</span>
                <span>+18%</span>
              </div>
              <div className='text-xs text-slate-500 mt-1'>نسبت به ماه قبل</div>
            </div>
          </div>

          <div className='space-y-3'>
            {casesByStatus.map(function(item, idx){
              return (
                <div key={idx} className='space-y-1.5'>
                  <div className='flex items-center justify-between text-sm'>
                    <div className='flex items-center gap-2'>
                      <div className='w-3 h-3 rounded-full' style={{backgroundColor: item.color}}></div>
                      <span className='text-slate-300'>{item.status}</span>
                    </div>
                    <div className='flex items-center gap-3'>
                      <span className='text-slate-400'>{item.count} پرونده</span>
                      <span className='text-slate-200 font-semibold min-w-[45px] text-left'>{item.percentage}%</span>
                    </div>
                  </div>
                  <div className='h-2 bg-slate-800/50 rounded-full overflow-hidden'>
                    <div 
                      className='h-full rounded-full transition-all duration-500'
                      style={{width: item.percentage + '%', backgroundColor: item.color}}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className='glass-card rounded-2xl border border-slate-700/40 bg-slate-900/60 backdrop-blur-xl shadow-2xl p-5'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center border border-blue-500/30'>
                <span className='material-icons text-blue-400'>pie_chart</span>
              </div>
              <div>
                <h3 className='text-base font-bold text-slate-50'>توزیع کارها</h3>
                <p className='text-xs text-slate-400'>بر اساس اولویت</p>
              </div>
            </div>
          </div>
          
          <div className='relative flex items-center justify-center py-6'>
            <svg width='180' height='180' viewBox='0 0 180 180' className='transform -rotate-90'>
              <circle cx='90' cy='90' r='70' fill='none' stroke='#1e293b' strokeWidth='20'/>
              <circle cx='90' cy='90' r='70' fill='none' stroke='#8b5cf6' strokeWidth='20' strokeDasharray='340' strokeDashoffset='85' strokeLinecap='round'/>
              <circle cx='90' cy='90' r='70' fill='none' stroke='#ec4899' strokeWidth='20' strokeDasharray='340' strokeDashoffset='170' strokeLinecap='round'/>
              <circle cx='90' cy='90' r='70' fill='none' stroke='#f59e0b' strokeWidth='20' strokeDasharray='340' strokeDashoffset='255' strokeLinecap='round'/>
            </svg>
            <div className='absolute inset-0 flex flex-col items-center justify-center'>
              <div className='text-3xl font-bold text-slate-50'>{todayTasks}</div>
              <div className='text-xs text-slate-400'>کار باز</div>
            </div>
          </div>

          <div className='space-y-2 mt-4'>
            <div className='flex items-center justify-between text-xs'>
              <div className='flex items-center gap-2'>
                <div className='w-2.5 h-2.5 rounded-full bg-purple-500'></div>
                <span className='text-slate-300'>فوری</span>
              </div>
              <span className='text-slate-200 font-semibold'>30%</span>
            </div>
            <div className='flex items-center justify-between text-xs'>
              <div className='flex items-center gap-2'>
                <div className='w-2.5 h-2.5 rounded-full bg-pink-500'></div>
                <span className='text-slate-300'>بالا</span>
              </div>
              <span className='text-slate-200 font-semibold'>40%</span>
            </div>
            <div className='flex items-center justify-between text-xs'>
              <div className='flex items-center gap-2'>
                <div className='w-2.5 h-2.5 rounded-full bg-amber-500'></div>
                <span className='text-slate-300'>متوسط</span>
              </div>
              <span className='text-slate-200 font-semibold'>25%</span>
            </div>
            <div className='flex items-center justify-between text-xs'>
              <div className='flex items-center gap-2'>
                <div className='w-2.5 h-2.5 rounded-full bg-indigo-500'></div>
                <span className='text-slate-300'>پایین</span>
              </div>
              <span className='text-slate-200 font-semibold'>5%</span>
            </div>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        <div className='glass-card rounded-2xl border border-slate-700/40 bg-slate-900/60 backdrop-blur-xl shadow-2xl p-5'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center border border-amber-500/30'>
                <span className='material-icons text-amber-400'>checklist</span>
              </div>
              <div>
                <h3 className='text-base font-bold text-slate-50'>کارهای در انتظار</h3>
                <p className='text-xs text-slate-400'>{todayTasks} مورد نیاز به اقدام</p>
              </div>
            </div>
            <button className='text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors'>
              مشاهده همه
            </button>
          </div>
          <div className='space-y-2 max-h-80 overflow-y-auto custom-scrollbar'>
            {openMyTasks.length === 0 && (
              <div className='py-8 text-center'>
                <span className='material-icons text-5xl text-slate-700 mb-2'>task_alt</span>
                <div className='text-sm text-slate-400'>در حال حاضر کار بازی ندارید</div>
              </div>
            )}
            {openMyTasks.map(function(task){
              const relatedCase=allCases.find(function(c){ return c.id===task.caseId; });
              return (
                <div key={task.id} className='group rounded-xl border border-slate-700/40 bg-slate-800/40 hover:bg-slate-800/60 p-3.5 transition-all hover:shadow-lg hover:border-emerald-500/30 cursor-pointer'>
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex-1 min-w-0'>
                      <div className='flex items-center gap-2 mb-1'>
                        <span className='text-sm font-semibold text-slate-100 truncate'>{task.title}</span>
                        <span className='inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium border border-amber-400/50 bg-amber-500/10 text-amber-200 shrink-0'>
                          در انتظار
                        </span>
                      </div>
                      <div className='flex items-center gap-3 text-xs text-slate-400'>
                        <span className='flex items-center gap-1'>
                          <span className='material-icons text-xs'>folder</span>
                          {relatedCase ? relatedCase.caseNumber : 'بدون پرونده'}
                        </span>
                        <span className='flex items-center gap-1'>
                          <span className='material-icons text-xs'>schedule</span>
                          {task.dueDateSh}
                        </span>
                      </div>
                    </div>
                    <button className='opacity-0 group-hover:opacity-100 transition-opacity'>
                      <span className='material-icons text-slate-400 hover:text-emerald-400 text-lg'>arrow_forward</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className='glass-card rounded-2xl border border-slate-700/40 bg-slate-900/60 backdrop-blur-xl shadow-2xl p-5'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center border border-cyan-500/30'>
                <span className='material-icons text-cyan-400'>mail</span>
              </div>
              <div>
                <h3 className='text-base font-bold text-slate-50'>آخرین مکاتبات</h3>
                <p className='text-xs text-slate-400'>{allLetters.length} نامه ثبت شده</p>
              </div>
            </div>
            <button className='text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors'>
              مشاهده همه
            </button>
          </div>
          <div className='space-y-2 max-h-80 overflow-y-auto custom-scrollbar'>
            {allLetters.length === 0 && (
              <div className='py-8 text-center'>
                <span className='material-icons text-5xl text-slate-700 mb-2'>drafts</span>
                <div className='text-sm text-slate-400'>هنوز نامه‌ای ثبت نشده</div>
              </div>
            )}
            {allLetters.slice(0,8).map(function(letter){
              const relatedCase=allCases.find(function(c){ return c.id===letter.caseId; });
              return (
                <div key={letter.id} className='group rounded-xl border border-slate-700/40 bg-slate-800/40 hover:bg-slate-800/60 p-3.5 transition-all hover:shadow-lg hover:border-cyan-500/30 cursor-pointer'>
                  <div className='flex items-start gap-3'>
                    <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center shrink-0 border border-cyan-500/30'>
                      <span className='material-icons text-cyan-400 text-base'>description</span>
                    </div>
                    <div className='flex-1 min-w-0'>
                      <div className='text-sm font-semibold text-slate-100 truncate mb-1'>{letter.subject}</div>
                      <div className='flex items-center justify-between text-xs text-slate-400'>
                        <span className='truncate'>از {letter.sender}</span>
                        <span className='shrink-0 mr-2'>{letter.letterDateSh}</span>
                      </div>
                      {relatedCase && (
                        <div className='mt-1 text-xs text-slate-500'>
                          پرونده: {relatedCase.caseNumber}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ModernStatCard(props){
  const { title, value, subtitle, icon, trend, trendUp } = props;
  return (
    <div className='glass-card rounded-2xl border border-slate-700/40 bg-slate-900/60 backdrop-blur-xl shadow-xl p-5 hover:shadow-2xl hover:border-emerald-500/30 transition-all duration-300 group cursor-pointer'>
      <div className='flex items-start justify-between mb-3'>
        <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 flex items-center justify-center border border-emerald-500/30 group-hover:scale-110 transition-transform'>
          <span className='material-icons text-emerald-400 text-xl'>{icon}</span>
        </div>
        <div className={'text-xs font-semibold flex items-center gap-1 ' + (trendUp ? 'text-emerald-400' : 'text-red-400')}>
          <span className='material-icons text-sm'>{trendUp ? 'trending_up' : 'trending_down'}</span>
          <span>{trend}</span>
        </div>
      </div>
      <div>
        <div className='text-3xl font-bold text-slate-50 mb-1'>{value}</div>
        <div className='text-sm font-semibold text-slate-300 mb-1'>{title}</div>
        <div className='text-xs text-slate-500'>{subtitle}</div>
      </div>
    </div>
  );
}

function getRoleIntro(role){
  switch(role){
    case 'secretariat-clerk':
      return 'نمای کلی پرونده‌های تازه وارد شده، نامه‌های مالی جدید و کارهایی که باید در دبیرخانه ثبت و به واحدهای بعدی ارسال شوند.';
    case 'requesting-unit':
      return 'پرونده‌های در انتظار تکمیل مدارک و اطلاعات از سوی واحد شما، به همراه کارهای باز و مهلت‌های اقدام.';
    case 'credits-officer':
      return 'پرونده‌های در مرحله تأمین اعتبار، کنترل سقف اعتبارات و کارهای مرتبط با صدور برگه‌های تأمین و حواله.';
    case 'accounting-clerk':
      return 'پرونده‌های در صف ثبت سند حسابداری، اسناد پیش‌نویس و موارد برگشتی از سامانه‌های بالادستی.';
    case 'deposits-officer':
      return 'پرونده‌های درگیر با سپرده‌ها، پیش‌پرداخت‌ها و تضمین‌های نقدی، به همراه هشدارهای نزدیک به سررسید.';
    case 'guarantees-officer':
      return 'پرونده‌های دارای انواع تضمین (مناقصه، حسن انجام کار، پیش‌پرداخت) و وضعیت تمدید یا ضبط هر تضمین.';
    case 'adjustment-officer':
      return 'پرونده‌هایی که به دلیل خطا در اسناد حسابداری نیاز به اصلاح دارند، همراه با پیام‌های خطا و وضعیت اصلاح.';
    case 'chief-accountant':
      return 'نگاه مدیریتی به پرونده‌های در انتظار تأیید نهایی، هشدارهای ریسک مالی و تکمیل بودن مدارک و چک‌لیست‌ها.';
    case 'office-manager':
      return 'خلاصه وضعیت پرونده‌ها و گردش کار در دفتر شما، شامل گلوگاه‌ها، موارد خارج از SLA و استفاده از ظرفیت اعتبارات.';
    case 'system-admin':
      return 'نمای کلی سلامت سامانه، نقش‌ها و دسترسی‌ها و حجم داده‌های در حال گردش (پرونده‌ها، نامه‌ها، کارها).';
    case 'auditor':
      return 'نمای مشاهده‌گر برای دسترسی سریع به تاریخچه پرونده‌ها، تغییر وضعیت‌ها و لاگ‌های ثبت شده بدون امکان ویرایش.';
    default:
      return 'نمای کلی وضعیت پرونده‌ها، مکاتبات و کارهای در حال گردش در سامانه دبیرخانه مالی.';
  }
}