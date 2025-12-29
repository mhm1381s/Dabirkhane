function TasksPage(props){
  const { state, user } = props;
  const tasks=state.tasks || [];
  const cases=state.cases || [];

  const myTasks=tasks.filter(function(t){ return t.assignedRole===user.role; });

  function handleComplete(taskId){
    AppStore.completeTask(taskId,user);
  }

  return (
    <div className='space-y-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-base font-semibold text-slate-50'>کارها و وظایف من</h2>
        <p className='text-[11px] text-slate-300'>فهرست کارهای ارجاع‌شده بر اساس نقش شما در گردش کار پرونده‌های مالی.</p>
      </div>
      <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft p-4'>
        <div className='flex items-center justify-between mb-3'>
          <div className='flex items-center gap-2'>
            <span className='material-icons text-[18px] text-emerald-300'>task</span>
            <h3 className='text-[13px] font-semibold text-slate-50'>لیست کارها</h3>
          </div>
          <span className='text-[11px] text-slate-400'>تعداد کارهای شما: {myTasks.length}</span>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full text-[11px] text-slate-100'>
            <thead>
              <tr className='text-slate-300 border-b border-slate-700/70'>
                <th className='py-2 text-right font-medium'>عنوان کار</th>
                <th className='py-2 text-right font-medium'>پرونده مرتبط</th>
                <th className='py-2 text-center font-medium'>مهلت اقدام</th>
                <th className='py-2 text-center font-medium'>وضعیت</th>
                <th className='py-2 text-center font-medium'>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {myTasks.length === 0 && (
                <tr>
                  <td colSpan={5} className='py-4 text-center text-slate-400'>
                    در حال حاضر کار فعالی برای شما ثبت نشده است.
                  </td>
                </tr>
              )}
              {myTasks.map(function(task){
                const relatedCase=cases.find(function(c){ return c.id===task.caseId; });
                const isDone=task.status==='done';
                return (
                  <tr key={task.id} className='border-b border-slate-800/60 last:border-b-0'>
                    <td className='py-2 max-w-xs'>{task.title}</td>
                    <td className='py-2'>
                      {relatedCase ? relatedCase.caseNumber : 'بدون پرونده'}
                    </td>
                    <td className='py-2 text-center'>{task.dueDateSh}</td>
                    <td className='py-2 text-center'>
                      {isDone ? (
                        <span className='inline-flex items-center rounded-full px-2 py-0.5 text-[10px] border border-emerald-400/80 bg-emerald-500/10 text-emerald-100'>
                          انجام شده
                        </span>
                      ) : (
                        <span className='inline-flex items-center rounded-full px-2 py-0.5 text-[10px] border border-amber-400/80 bg-amber-500/10 text-amber-100'>
                          در انتظار اقدام
                        </span>
                      )}
                    </td>
                    <td className='py-2 text-center'>
                      <button
                        type='button'
                        disabled={isDone}
                        onClick={function(){ handleComplete(task.id); }}
                        className={
                          'inline-flex items-center rounded-xl px-3 py-1 text-[11px] font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-400/80 ' +
                          (isDone
                            ? 'bg-slate-800/80 text-slate-400 border border-slate-600/80 cursor-default'
                            : 'bg-emerald-500 hover:bg-emerald-400 text-slate-900 border border-emerald-400/80')
                        }
                      >
                        {!isDone && (
                          <span className='material-icons text-[16px] ml-1'>done</span>
                        )}
                        {isDone ? 'انجام شده' : 'ثبت انجام کار'}
                      </button>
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
