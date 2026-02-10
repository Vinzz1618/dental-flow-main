import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import { patients, appointments } from '@/data/mockData';
import { UserPlus, Calendar, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StaffDashboard() {
  const todayAppointments = appointments.filter((a) => a.date === '2024-02-05');
  const waitingPatients = todayAppointments.filter((a) => a.status === 'Waiting');
  const inProgressPatients = todayAppointments.filter((a) => a.status === 'In Progress');
  const completedPatients = todayAppointments.filter((a) => a.status === 'Completed');

  const stats = [
    { title: 'Total Patients', value: patients.length, icon: UserPlus, color: 'bg-primary/10 text-primary' },
    { title: 'Today\'s Appointments', value: todayAppointments.length, icon: Calendar, color: 'bg-success/10 text-success' },
    { title: 'Waiting', value: waitingPatients.length, icon: Clock, color: 'bg-warning/10 text-warning' },
    { title: 'Completed', value: completedPatients.length, icon: CheckCircle, color: 'bg-accent text-accent-foreground' },
  ];

  return (
    <Layout role="staff" title="Reception Dashboard" subtitle="Manage appointments and patient check-ins">
      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Link to="/staff/add-patient">
          <NeuCard hover className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-3">
              <UserPlus className="w-6 h-6 text-primary" />
            </div>
            <p className="font-medium text-foreground">New Patient</p>
          </NeuCard>
        </Link>
        <Link to="/staff/appointments">
          <NeuCard hover className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-success/10 flex items-center justify-center mb-3">
              <Calendar className="w-6 h-6 text-success" />
            </div>
            <p className="font-medium text-foreground">Schedule</p>
          </NeuCard>
        </Link>
        <Link to="/staff/status">
          <NeuCard hover className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-warning/10 flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <p className="font-medium text-foreground">Visit Status</p>
          </NeuCard>
        </Link>
        <NeuCard hover className="text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-accent flex items-center justify-center mb-3">
            <CheckCircle className="w-6 h-6 text-accent-foreground" />
          </div>
          <p className="font-medium text-foreground">Check-in</p>
        </NeuCard>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <NeuCard
            key={stat.title}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
          >
            <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.title}</p>
          </NeuCard>
        ))}
      </div>

      {/* Live Status Board */}
      <NeuCard>
        <h3 className="text-lg font-display font-bold text-foreground mb-6">Live Status Board</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Waiting */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-warning animate-pulse-soft" />
              <h4 className="font-medium text-foreground">Waiting ({waitingPatients.length})</h4>
            </div>
            {waitingPatients.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-xl bg-warning/10 border border-warning/20"
              >
                <p className="font-medium text-foreground">{apt.patientName}</p>
                <p className="text-sm text-muted-foreground">{apt.type}</p>
                <p className="text-xs text-warning mt-2">{apt.time}</p>
              </div>
            ))}
            {waitingPatients.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No patients waiting</p>
            )}
          </div>

          {/* In Progress */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse-soft" />
              <h4 className="font-medium text-foreground">In Treatment ({inProgressPatients.length})</h4>
            </div>
            {inProgressPatients.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-xl bg-primary/10 border border-primary/20"
              >
                <p className="font-medium text-foreground">{apt.patientName}</p>
                <p className="text-sm text-muted-foreground">{apt.type}</p>
                <p className="text-xs text-primary mt-2">with {apt.doctorName}</p>
              </div>
            ))}
            {inProgressPatients.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No patients in treatment</p>
            )}
          </div>

          {/* Completed */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-success" />
              <h4 className="font-medium text-foreground">Completed ({completedPatients.length})</h4>
            </div>
            {completedPatients.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-xl bg-success/10 border border-success/20"
              >
                <p className="font-medium text-foreground">{apt.patientName}</p>
                <p className="text-sm text-muted-foreground">{apt.type}</p>
                <p className="text-xs text-success mt-2">Checked out</p>
              </div>
            ))}
            {completedPatients.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">No completed visits</p>
            )}
          </div>
        </div>
      </NeuCard>
    </Layout>
  );
}