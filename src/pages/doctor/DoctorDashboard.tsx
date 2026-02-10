import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import { patients, doctors, appointments } from '@/data/mockData';
import { Users, Calendar, ClipboardCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

// Simulating logged in doctor
const currentDoctor = doctors[0];

export default function DoctorDashboard() {
  const myPatients = patients.filter((p) => p.assignedDoctor === currentDoctor.id);
  const todayAppointments = appointments.filter(
    (a) => a.doctorId === currentDoctor.id && a.date === '2024-02-05'
  );

  const stats = [
    { title: 'My Patients', value: myPatients.length, icon: Users, color: 'bg-primary/10 text-primary' },
    { title: 'Today\'s Appointments', value: todayAppointments.length, icon: Calendar, color: 'bg-success/10 text-success' },
    { title: 'Pending Treatments', value: myPatients.filter((p) => p.treatments.some((t) => t.status === 'Ongoing')).length, icon: ClipboardCheck, color: 'bg-warning/10 text-warning' },
    { title: 'Avg. Treatment Time', value: '45 min', icon: Clock, color: 'bg-accent text-accent-foreground' },
  ];

  return (
    <Layout role="doctor" title={`Welcome, ${currentDoctor.name}`} subtitle={currentDoctor.specialization}>
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <NeuCard
            key={stat.title}
            hover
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

      <div className="grid lg:grid-cols-2 gap-6">
        {/* My Patients */}
        <NeuCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-display font-bold text-foreground">My Patients</h3>
            <Link to="/doctor/patients" className="text-sm text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {myPatients.slice(0, 4).map((patient, index) => (
              <Link
                key={patient.id}
                to={`/doctor/patients/${patient.id}`}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-4 rounded-xl bg-muted/50 hover:bg-muted hover:scale-[1.02] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-medium mb-3">
                    {patient.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <p className="font-medium text-foreground text-sm">{patient.name}</p>
                  <p className="text-xs text-muted-foreground">{patient.age} years</p>
                  <div className="mt-2">
                    <StatusBadge status={patient.status} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </NeuCard>

        {/* Today's Schedule */}
        <NeuCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-display font-bold text-foreground">Today's Schedule</h3>
            <span className="text-sm text-muted-foreground">{todayAppointments.length} appointments</span>
          </div>
          <div className="space-y-3">
            {todayAppointments.map((apt, index) => (
              <div
                key={apt.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-center">
                  <p className="text-lg font-bold text-primary">{apt.time.split(':')[0]}</p>
                  <p className="text-xs text-muted-foreground">{apt.time.split(':')[1]} AM</p>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">{apt.type}</p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            ))}
            {todayAppointments.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No appointments today</p>
            )}
          </div>
        </NeuCard>
      </div>
    </Layout>
  );
}