function StatCard(props){
  const { title, value, subtitle, icon } = props;
  return (
    <div className='glass-card relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70 backdrop-blur shadow-soft px-4 py-3 flex flex-col gap-1'>
      <div className='flex items-center justify-between'>
        <div className='flex flex-col gap-0.5'>
          <span className='text-[11px] text-slate-300/90'>{title}</span>
          <span className='text-base font-semibold text-emerald-300'>{value}</span>
        </div>
        {icon && (
          <div className='inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/50'>
            <span className='material-icons text-[18px] text-emerald-300'>{icon}</span>
          </div>
        )}
      </div>
      {subtitle && (
        <span className='text-[10px] text-slate-400 mt-1'>{subtitle}</span>
      )}
    </div>
  );
}
