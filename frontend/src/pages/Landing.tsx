import { Link } from 'react-router-dom';

const cardData = [
  {
    title: 'Patients',
    description: 'Book appointments, manage prescriptions, upload reports, and use our AI symptom checker.',
    href: '/login?role=patient'
  },
  {
    title: 'Doctors',
    description: 'Control your availability, consult via video, and generate secured digital prescriptions.',
    href: '/login?role=doctor'
  },
  {
    title: 'Admins',
    description: 'Oversee operations, manage departments & inventory, and broadcast trusted updates.',
    href: '/login?role=admin'
  }
];

const Landing = () => (
  <main className="min-h-screen bg-gradient-to-b from-white to-slate-100 p-6">
    <header className="max-w-5xl mx-auto text-center space-y-4 py-10">
      <p className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 inline-block text-sm font-medium">
        Smart Health Appointment & Prescription Tracker System
      </p>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
        Coordinate appointments, prescriptions, and care from one secure hub.
      </h1>
      <p className="text-lg text-slate-600">
        SHAPTS aligns patients, doctors, and administrators with AI assistants, encrypted storage, and multi-channel
        notifications.
      </p>
      <div className="flex justify-center gap-4">
        <Link className="btn-primary" to="/register">
          Create account
        </Link>
        <Link className="btn-secondary" to="/login">
          Sign in
        </Link>
      </div>
    </header>
    <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {cardData.map((card) => (
        <article key={card.title} className="rounded-2xl border bg-white shadow-sm p-6 space-y-4">
          <h3 className="text-2xl font-semibold">{card.title}</h3>
          <p className="text-slate-600 text-sm">{card.description}</p>
          <Link to={card.href} className="text-brand font-medium">
            Access {card.title} →
          </Link>
        </article>
      ))}
    </section>
  </main>
);

export default Landing;

