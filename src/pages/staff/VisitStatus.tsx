import { useState } from 'react';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { appointments } from '@/data/mockData';
import { Clock, Play, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

type Status = 'Waiting' | 'In Progress' | 'Completed' | 'Cancelled';

export default function VisitStatus() {
  const [appointmentsList, setAppointmentsList] = useState(
    appointments.filter((a) => a.date === '2024-02-05')
  );

  const updateStatus = (id: string, newStatus: Status) => {
    setAppointmentsList(
      appointmentsList.map((apt) =>
        apt.id === id ? { ...apt, status: newStatus } : apt
      )
    );
  };

  const waiting = appointmentsList.filter((a) => a.status === 'Waiting');
  const inProgress = appointmentsList.filter((a) => a.status === 'In Progress');
  const completed = appointmentsList.filter((a) => a.status === 'Completed');

  const StatusCard = ({ apt }: { apt: typeof appointments[0] }) => (
    <NeuCard className="mb-4 animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-medium">
            {apt.patientName.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <h4 className="font-medium text-foreground">{apt.patientName}</h4>
            <p className="text-sm text-muted-foreground">{apt.type}</p>
            <div className="flex items-center gap-2 mt-1">
              <Clock className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{apt.time}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">{apt.doctorName}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          {apt.status === 'Waiting' && (
            <NeuButton
              size="sm"
              onClick={() => updateStatus(apt.id, 'In Progress')}
            >
              <Play className="w-4 h-4" />
              Start
            </NeuButton>
          )}
          {apt.status === 'In Progress' && (
            <NeuButton
              size="sm"
              onClick={() => updateStatus(apt.id, 'Completed')}
            >
              <CheckCircle className="w-4 h-4" />
              Complete
            </NeuButton>
          )}
          {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
            <NeuButton
              variant="ghost"
              size="sm"
              onClick={() => updateStatus(apt.id, 'Cancelled')}
            >
              <XCircle className="w-4 h-4" />
            </NeuButton>
          )}
          {apt.status === 'Completed' && (
            <NeuButton
              variant="secondary"
              size="sm"
              onClick={() => updateStatus(apt.id, 'Waiting')}
            >
              <RefreshCw className="w-4 h-4" />
              Reset
            </NeuButton>
          )}
        </div>
      </div>
    </NeuCard>
  );

  return (
    <Layout role="staff" title="Visit Status Board" subtitle="Track patient visits in real-time">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Waiting Column */}
        <div>
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-4 h-4 rounded-full bg-warning animate-pulse-soft" />
            <h3 className="text-lg font-display font-bold text-foreground">
              Waiting
            </h3>
            <span className="ml-auto px-3 py-1 rounded-full bg-warning/20 text-warning text-sm font-medium">
              {waiting.length}
            </span>
          </div>
          <div className="space-y-4">
            {waiting.map((apt) => (
              <StatusCard key={apt.id} apt={apt} />
            ))}
            {waiting.length === 0 && (
              <NeuCard className="text-center py-8">
                <p className="text-muted-foreground">No patients waiting</p>
              </NeuCard>
            )}
          </div>
        </div>

        {/* In Progress Column */}
        <div>
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-4 h-4 rounded-full bg-primary animate-pulse-soft" />
            <h3 className="text-lg font-display font-bold text-foreground">
              In Treatment
            </h3>
            <span className="ml-auto px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
              {inProgress.length}
            </span>
          </div>
          <div className="space-y-4">
            {inProgress.map((apt) => (
              <StatusCard key={apt.id} apt={apt} />
            ))}
            {inProgress.length === 0 && (
              <NeuCard className="text-center py-8">
                <p className="text-muted-foreground">No patients in treatment</p>
              </NeuCard>
            )}
          </div>
        </div>

        {/* Completed Column */}
        <div>
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-4 h-4 rounded-full bg-success" />
            <h3 className="text-lg font-display font-bold text-foreground">
              Completed
            </h3>
            <span className="ml-auto px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium">
              {completed.length}
            </span>
          </div>
          <div className="space-y-4">
            {completed.map((apt) => (
              <StatusCard key={apt.id} apt={apt} />
            ))}
            {completed.length === 0 && (
              <NeuCard className="text-center py-8">
                <p className="text-muted-foreground">No completed visits</p>
              </NeuCard>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}