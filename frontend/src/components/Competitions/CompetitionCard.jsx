import CompetitionImage from "./CompetitionImage";
import CompetitionInfo from "./CompetitionInfo";
import CompetitionMeta from "./CompetitionMeta";
import CompetitionAction from "./CompetitionAction";

function CompetitionCard({
  competition,
  onDetail,
}) {

  const {
    image,
    category,
    title,
    description,
    prizePool,
    deadline,
    teamType,
  } = competition;

  return (
    <div
      className="
        bg-white rounded-2xl
        border border-slate-100
        p-4 flex flex-col
        shadow-sm hover:shadow-md
        transition-shadow duration-200
      "
    >

      <CompetitionImage
        src={image}
        alt={title}
      />

      <CompetitionInfo
        category={category}
        title={title}
        description={description}
        teamType={teamType}
      />

      <CompetitionMeta
        prizePool={prizePool}
        deadline={deadline}
      />

      <CompetitionAction
        onClick={() =>
          onDetail?.(competition)
        }
      />

    </div>
  );
}

export default CompetitionCard;