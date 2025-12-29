function AuditLogPage(props){
  const { state } = props;
  const logs=state.audit || [];

  return (
    <div className='space-y-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-base font-semibold text-slate-50'>گزارش گردش و ممیزی</h2>
        <p className='text-[11px] text-slate-300'>مشاهده تاریخچه اقدامات انجام‌شده بر روی پرونده‌ها، نامه‌ها و کارها در سامانه.</p>
      </div>
      <div className='glass-card rounded-2xl border border-slate-700/70 bg-slate-900/80 backdrop-blur shadow-soft p-4'>
        <div className='flex items-center justify-between mb-3'>
          <div className='flex items-center gap-2'>
            <span className='material-icons text-[18px] text-emerald-300'>history</span>
            <h3 className='text-[13px] font-semibold text-slate-50'>آخرین رویدادها</h3>
          </div>
          <span className='text-[11px] text-slate-400'>تعداد رویدادها: {logs.length}</span>
        </div>
        <div className='max-h-80 overflow-y-auto space-y-2 text-[11px]'>
          {logs.length === 0 && (
            <div className='text-slate-400'>تاکنون رویدادی در سامانه ثبت نشده است.</div>
          )}
          {logs.map(function(item){
            return (
              <div key={item.id} className='rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2 flex flex-col gap-0.5'>
                <div className='flex items-center justify-between'>
                  <span className='font-medium text-slate-50'>{item.message}</span>
                  <span className='text-[10px] text-slate-400'>{item.ts}</span>
                </div>
                <div className='flex items-center justify-between text-[10px] text-slate-400'>
                  <span>کاربر: {item.actorName}</span>
                  <span>نوع: {item.entityType}</span>
                  {item.entityId && <span>شناسه: {item.entityId}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
