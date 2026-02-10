import { useState } from 'react';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { NeuInput } from '@/components/common/NeuInput';
import { StatusBadge } from '@/components/common/StatusBadge';
import { patients, doctors } from '@/data/mockData';
import { Save, Plus, Trash2 } from 'lucide-react';

// Simulating logged in doctor
const currentDoctor = doctors[0];

export default function TreatmentNotes() {
  const myPatients = patients.filter((p) => p.assignedDoctor === currentDoctor.id);
  const [selectedPatient, setSelectedPatient] = useState(myPatients[0]);
  const [diagnosis, setDiagnosis] = useState('');
  const [treatmentPlan, setTreatmentPlan] = useState('');
  const [prescriptions, setPrescriptions] = useState<{ name: string; dosage: string; duration: string }[]>([
    { name: '', dosage: '', duration: '' },
  ]);

  const addPrescription = () => {
    setPrescriptions([...prescriptions, { name: '', dosage: '', duration: '' }]);
  };

  const removePrescription = (index: number) => {
    setPrescriptions(prescriptions.filter((_, i) => i !== index));
  };

  const updatePrescription = (index: number, field: string, value: string) => {
    const updated = [...prescriptions];
    updated[index] = { ...updated[index], [field]: value };
    setPrescriptions(updated);
  };

  return (
    <Layout role="doctor" title="Treatment Notes" subtitle="Update patient diagnosis and prescriptions">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <NeuCard>
          <h3 className="text-lg font-display font-bold text-foreground mb-4">Select Patient</h3>
          <div className="space-y-2">
            {myPatients.map((patient) => (
              <button
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${
                  selectedPatient?.id === patient.id
                    ? 'bg-primary/10 border-l-4 border-primary'
                    : 'hover:bg-muted'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                  {patient.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{patient.name}</p>
                  <p className="text-xs text-muted-foreground">{patient.age} years</p>
                </div>
              </button>
            ))}
          </div>
        </NeuCard>

        {/* Treatment Form */}
        <div className="lg:col-span-2 space-y-6">
          {selectedPatient ? (
            <>
              {/* Patient Summary */}
              <NeuCard>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
                    {selectedPatient.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-foreground">
                      {selectedPatient.name}
                    </h2>
                    <p className="text-muted-foreground">
                      {selectedPatient.age} years • {selectedPatient.gender} • {selectedPatient.phone}
                    </p>
                    <StatusBadge status={selectedPatient.status} className="mt-1" />
                  </div>
                </div>
              </NeuCard>

              {/* Diagnosis & Treatment */}
              <NeuCard>
                <h3 className="text-lg font-display font-bold text-foreground mb-4">
                  Diagnosis & Treatment Plan
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Diagnosis
                    </label>
                    <textarea
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="Enter diagnosis details..."
                      className="w-full h-32 p-4 rounded-xl neu-input resize-none focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Treatment Plan
                    </label>
                    <textarea
                      value={treatmentPlan}
                      onChange={(e) => setTreatmentPlan(e.target.value)}
                      placeholder="Enter treatment plan..."
                      className="w-full h-32 p-4 rounded-xl neu-input resize-none focus:outline-none"
                    />
                  </div>
                </div>
              </NeuCard>

              {/* Prescriptions */}
              <NeuCard>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-display font-bold text-foreground">
                    Prescriptions
                  </h3>
                  <NeuButton variant="secondary" size="sm" onClick={addPrescription}>
                    <Plus className="w-4 h-4" />
                    Add Medicine
                  </NeuButton>
                </div>
                <div className="space-y-4">
                  {prescriptions.map((rx, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-4 gap-4 p-4 rounded-xl bg-muted/50 animate-fade-in"
                    >
                      <div className="col-span-2">
                        <NeuInput
                          placeholder="Medicine name"
                          value={rx.name}
                          onChange={(e) => updatePrescription(index, 'name', e.target.value)}
                        />
                      </div>
                      <NeuInput
                        placeholder="Dosage"
                        value={rx.dosage}
                        onChange={(e) => updatePrescription(index, 'dosage', e.target.value)}
                      />
                      <div className="flex gap-2">
                        <NeuInput
                          placeholder="Duration"
                          value={rx.duration}
                          onChange={(e) => updatePrescription(index, 'duration', e.target.value)}
                        />
                        {prescriptions.length > 1 && (
                          <button
                            onClick={() => removePrescription(index)}
                            className="p-3 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </NeuCard>

              {/* Save Button */}
              <div className="flex justify-end">
                <NeuButton size="lg">
                  <Save className="w-5 h-5" />
                  Save Treatment Notes
                </NeuButton>
              </div>
            </>
          ) : (
            <NeuCard>
              <p className="text-center text-muted-foreground py-12">
                Select a patient to add treatment notes
              </p>
            </NeuCard>
          )}
        </div>
      </div>
    </Layout>
  );
}