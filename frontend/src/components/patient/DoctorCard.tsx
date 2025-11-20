import type { DoctorSummary } from '../../types';

type DoctorCardProps = {
  doctor: DoctorSummary;
  onSelect: (doctorId: string) => void;
  isSelected: boolean;
};

const DoctorCard = ({ doctor, onSelect, isSelected }: DoctorCardProps) => {
  const nextDay = doctor.availability?.[0];
  const nextSlot = nextDay?.slots?.[0];
  const nextLabel = nextDay && nextSlot ? `${nextDay.day} • ${nextSlot.start}-${nextSlot.end}` : 'See schedule';
  const avatar =
    doctor.avatar ||
    `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(doctor.name)}`;

  return (
    <button
      className={`card text-left space-y-4 border-2 transition hover:border-brand/60 ${
        isSelected ? 'border-brand shadow-lg shadow-brand/10' : 'border-transparent'
      }`}
      onClick={() => onSelect(doctor.id)}
    >
      <div className="flex items-center gap-4">
        <img src={avatar} alt={doctor.name} className="h-12 w-12 rounded-full object-cover" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold text-slate-900">{doctor.name}</p>
            <span className="badge-soft">{doctor.rating?.toFixed(1) ?? '4.8'} ★</span>
          </div>
          <p className="text-sm text-slate-500">{doctor.department}</p>
          <p className="text-xs text-slate-500">
            {doctor.experienceYears ?? 5}+ yrs • ${doctor.consultationFee ?? 30} per visit
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {doctor.specialties.slice(0, 3).map((spec) => (
          <span key={spec} className="pill">
            {spec}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>{nextLabel}</span>
        <span className="text-xs text-emerald-600">
          {doctor.consultationModes?.includes('virtual') ? 'Video' : 'In clinic'}
        </span>
      </div>
    </button>
  );
};

export default DoctorCard;

