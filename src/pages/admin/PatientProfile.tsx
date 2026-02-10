import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { StatusBadge } from '@/components/common/StatusBadge';
import { patients, doctors } from '@/data/mockData';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  FileText,
  DollarSign,
  Edit2,
  UserCog
} from 'lucide-react';
import { useState } from 'react';

type Tab = 'overview' | 'treatments' | 'billing';

export default function PatientProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  
  const patient = patients.find((p) => p.id === id);
  const doctor = doctors.find((d) => d.id === patient?.assignedDoctor);

  if (!patient) {
    return (
      <Layout role="admin" title="Patient Not Found">
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Patient not found</p>
          <Link to="/admin/patients">
            <NeuButton>Back to Patients</NeuButton>
          </Link>
        </div>
      </Layout>
    );
  }

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview', icon: FileText },
    { id: 'treatments' as Tab, label: 'Treatments', icon: Calendar },
    { id: 'billing' as Tab, label: 'Billing', icon: DollarSign },
  ];

  return (
    <Layout role="admin" title="Patient Profile" subtitle={`ID: ${patient.id}`}>
      {/* Back Button */}
      <Link
        to="/admin/patients"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Patients
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patient Info Card */}
        <NeuCard className="lg:col-span-1">
          <div className="text-center mb-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-3xl font-bold mb-4">
              {patient.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <h2 className="text-xl font-display font-bold text-foreground">
              {patient.name}
            </h2>
            <StatusBadge status={patient.status} className="mt-2" />
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{patient.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{patient.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{patient.address}</span>
            </div>
          </div>

          <div className="border-t border-border pt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Age</span>
              <span className="text-foreground">{patient.age} years</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Gender</span>
              <span className="text-foreground">{patient.gender}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Assigned Doctor</span>
              <span className="text-foreground">{doctor?.name || 'Unassigned'}</span>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <NeuButton className="w-full" size="sm">
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </NeuButton>
            <NeuButton variant="secondary" className="w-full" size="sm">
              <UserCog className="w-4 h-4" />
              Assign Doctor
            </NeuButton>
          </div>
        </NeuCard>

        {/* Tabs Content */}
        <div className="lg:col-span-2">
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground neu-button'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <NeuCard>
                <h3 className="text-lg font-display font-bold text-foreground mb-4">
                  Quick Stats
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-xl bg-muted/50">
                    <p className="text-2xl font-bold text-primary">
                      {patient.treatments.length}
                    </p>
                    <p className="text-sm text-muted-foreground">Treatments</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted/50">
                    <p className="text-2xl font-bold text-success">
                      {patient.treatments.filter((t) => t.status === 'Completed').length}
                    </p>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted/50">
                    <p className="text-2xl font-bold text-warning">
                      ${patient.billingHistory.reduce((acc, b) => acc + b.amount, 0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Total Billed</p>
                  </div>
                </div>
              </NeuCard>

              <NeuCard>
                <h3 className="text-lg font-display font-bold text-foreground mb-4">
                  Appointment Timeline
                </h3>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                  <div className="space-y-6">
                    {[...patient.treatments].reverse().map((treatment, index) => (
                      <div key={treatment.id} className="relative pl-10 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                        <div className={`absolute left-2.5 w-3 h-3 rounded-full border-2 border-card ${
                          treatment.status === 'Completed' ? 'bg-success' :
                          treatment.status === 'Ongoing' ? 'bg-primary' : 'bg-warning'
                        }`} />
                        <div className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-foreground">{treatment.procedure}</span>
                            <StatusBadge status={treatment.status} />
                          </div>
                          <p className="text-sm text-muted-foreground">{treatment.notes}</p>
                          <p className="text-xs text-muted-foreground mt-2">{treatment.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </NeuCard>
            </div>
          )}

          {activeTab === 'treatments' && (
            <NeuCard className="animate-fade-in">
              <h3 className="text-lg font-display font-bold text-foreground mb-4">
                Treatment History
              </h3>
              <div className="space-y-4">
                {patient.treatments.map((treatment) => (
                  <div
                    key={treatment.id}
                    className="p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">{treatment.procedure}</h4>
                      <StatusBadge status={treatment.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Date: </span>
                        <span className="text-foreground">{treatment.date}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tooth: </span>
                        <span className="text-foreground">{treatment.tooth || 'N/A'}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Doctor: </span>
                        <span className="text-foreground">{treatment.doctor}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Notes: </span>
                        <span className="text-foreground">{treatment.notes}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </NeuCard>
          )}

          {activeTab === 'billing' && (
            <NeuCard className="animate-fade-in">
              <h3 className="text-lg font-display font-bold text-foreground mb-4">
                Billing History
              </h3>
              <div className="space-y-4">
                {patient.billingHistory.map((bill) => (
                  <div
                    key={bill.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-foreground">{bill.description}</p>
                      <p className="text-sm text-muted-foreground">{bill.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">${bill.amount}</p>
                      <StatusBadge status={bill.status} />
                    </div>
                  </div>
                ))}
              </div>
            </NeuCard>
          )}
        </div>
      </div>
    </Layout>
  );
}