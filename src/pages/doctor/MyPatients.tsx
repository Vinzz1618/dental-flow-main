import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuInput } from '@/components/common/NeuInput';
import { StatusBadge } from '@/components/common/StatusBadge';
import { patients, doctors } from '@/data/mockData';
import { Search, Calendar, FileText } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

// Simulating logged in doctor
const currentDoctor = doctors[0];

export default function MyPatients() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const myPatients = patients
    .filter((p) => p.assignedDoctor === currentDoctor.id)
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Layout role="doctor" title="My Patients" subtitle={`${myPatients.length} patients assigned to you`}>
      {/* Search */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <NeuInput
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-11"
        />
      </div>

      {/* Patient Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myPatients.map((patient, index) => {
          const latestTreatment = patient.treatments[patient.treatments.length - 1];
          return (
            <Link
              key={patient.id}
              to={`/doctor/patients/${patient.id}`}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <NeuCard hover className="h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground text-lg font-bold">
                      {patient.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground">{patient.name}</h3>
                      <p className="text-sm text-muted-foreground">{patient.age} years • {patient.gender}</p>
                    </div>
                  </div>
                  <StatusBadge status={patient.status} />
                </div>

                {/* Latest Treatment */}
                {latestTreatment && (
                  <div className="p-3 rounded-xl bg-muted/50 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <FileText className="w-4 h-4" />
                      <span>Latest Treatment</span>
                    </div>
                    <p className="text-sm font-medium text-foreground">{latestTreatment.procedure}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">{latestTreatment.date}</span>
                      <StatusBadge status={latestTreatment.status} />
                    </div>
                  </div>
                )}

                {/* Next Appointment */}
                {patient.nextAppointment && (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Next:</span>
                    <span className="text-foreground font-medium">{patient.nextAppointment}</span>
                  </div>
                )}
              </NeuCard>
            </Link>
          );
        })}
      </div>

      {myPatients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No patients found</p>
        </div>
      )}
    </Layout>
  );
}