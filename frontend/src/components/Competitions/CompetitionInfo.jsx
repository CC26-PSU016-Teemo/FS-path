import { Users } from 'lucide-react';

function CompetitionInfo({
  category,
  title,
  description,
  teamType,
}) {
  console.log(teamType );

  return (
    <div className="mb-4 flex-1">

      <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1.5">
        {category}
      </p>

      <h3 className="text-lg font-extrabold text-slate-900 mb-2 leading-snug">
        {title}
      </h3>

      <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-3">
        {description}
      </p>

      <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">

        <Users className="w-3.5 h-3.5" />

        <span className="capitalize">
          {teamType}
        </span>

      </div>

    </div>
  );
}

export default CompetitionInfo;