function TaskCard({ task }) {
   return (
      <article
         className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
      >
         <h3 className="text-lg font-semibold text-white"
         >{task.title}</h3>

         <p className="mt-2 text-sm text-slate-400"
         >{task.status}</p>
      </article>
   ) 
}

export default TaskCard