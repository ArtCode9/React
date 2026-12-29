function TaskStatsCard({ label, value}) { 
   return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-2xl shadow-lg">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-1 text-3xl font-bold">{value}</p>
      </div>
   )
}
export default TaskStatsCard

/* 
label and value are props 
and parent supplies them and the card displays them,
the card does not need to know how task stored or counted
*/