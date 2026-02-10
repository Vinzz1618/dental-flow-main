import { useState } from 'react';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { NeuInput } from '@/components/common/NeuInput';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Modal } from '@/components/common/Modal';
import { patients, doctors, Patient } from '@/data/mockData';
import { Search, Filter, Eye, Edit2, Trash2, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PatientList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDoctor, setFilterDoctor] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDoctor = !filterDoctor || patient.assignedDoctor === filterDoctor;
    const matchesStatus = !filterStatus || patient.status === filterStatus;
    return matchesSearch && matchesDoctor && matchesStatus;
  });

  const handleDelete = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowDeleteModal(true);
  };

  return (
    <Layout role="admin" title="Patient Management" subtitle="View and manage all patient records">
      {/* Filters */}
      <NeuCard className="mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <NeuInput
              placeholder="Search by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={filterDoctor}
              onChange={(e) => setFilterDoctor(e.target.value)}
              className="neu-input px-4 py-3 text-sm"
            >
              <option value="">All Doctors</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name}
                </option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="neu-input px-4 py-3 text-sm"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <NeuButton>
            <UserPlus className="w-4 h-4" />
            Add Patient
          </NeuButton>
        </div>
      </NeuCard>

      {/* Patient Table */}
      <NeuCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Patient ID
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Name
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Age
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Contact
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Assigned Doctor
                </th>
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient, index) => {
                const doctor = doctors.find((d) => d.id === patient.assignedDoctor);
                return (
                  <tr
                    key={patient.id}
                    className="border-b border-border/50 hover:bg-muted/30 transition-colors animate-fade-in"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <td className="py-4 px-4">
                      <span className="text-sm font-mono text-muted-foreground">
                        {patient.id}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                          {patient.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{patient.name}</p>
                          <p className="text-xs text-muted-foreground">{patient.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-foreground">{patient.age}</td>
                    <td className="py-4 px-4 text-sm text-foreground">{patient.phone}</td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-foreground">
                        {doctor?.name || 'Unassigned'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge status={patient.status} />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/patients/${patient.id}`}
                          className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="p-2 rounded-lg hover:bg-warning/10 text-muted-foreground hover:text-warning transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(patient)}
                          className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No patients found matching your criteria</p>
          </div>
        )}
      </NeuCard>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Patient"
      >
        <p className="text-muted-foreground mb-6">
          Are you sure you want to delete{' '}
          <span className="font-medium text-foreground">{selectedPatient?.name}</span>?
          This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-3">
          <NeuButton variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </NeuButton>
          <NeuButton variant="danger" onClick={() => setShowDeleteModal(false)}>
            Delete Patient
          </NeuButton>
        </div>
      </Modal>
    </Layout>
  );
}