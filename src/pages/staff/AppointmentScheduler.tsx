import { useState } from 'react';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { Modal } from '@/components/common/Modal';
import { StatusBadge } from '@/components/common/StatusBadge';
import { appointments, doctors, patients } from '@/data/mockData';
import { ChevronLeft, ChevronRight, Plus, Clock, User } from 'lucide-react';

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
];

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AppointmentScheduler() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 1, 5)); // Feb 5, 2024
  const [selectedSlot, setSelectedSlot] = useState<{ date: string; time: string } | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedPatient, setSelectedPatient] = useState('');

  // Get week dates
  const getWeekDates = () => {
    const dates = [];
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getAppointmentsForSlot = (date: Date, time: string) => {
    const dateStr = formatDate(date);
    return appointments.filter((apt) => apt.date === dateStr && apt.time === time);
  };

  const handleSlotClick = (date: Date, time: string) => {
    setSelectedSlot({ date: formatDate(date), time });
    setShowModal(true);
  };

  const isToday = (date: Date) => {
    const today = new Date(2024, 1, 5); // Feb 5, 2024
    return formatDate(date) === formatDate(today);
  };

  return (
    <Layout role="staff" title="Appointment Scheduler" subtitle="Manage and book appointments">
      {/* Calendar Header */}
      <NeuCard className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <NeuButton variant="ghost" size="sm" onClick={prevWeek}>
              <ChevronLeft className="w-5 h-5" />
            </NeuButton>
            <h3 className="text-lg font-display font-bold text-foreground">
              {weekDates[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <NeuButton variant="ghost" size="sm" onClick={nextWeek}>
              <ChevronRight className="w-5 h-5" />
            </NeuButton>
          </div>
          <NeuButton onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4" />
            New Appointment
          </NeuButton>
        </div>
      </NeuCard>

      {/* Calendar Grid */}
      <NeuCard className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Day Headers */}
          <div className="grid grid-cols-8 gap-2 mb-4">
            <div className="text-sm font-medium text-muted-foreground py-2">Time</div>
            {weekDates.map((date, index) => (
              <div
                key={index}
                className={`text-center py-2 rounded-xl ${
                  isToday(date) ? 'bg-primary/10' : ''
                }`}
              >
                <p className="text-xs text-muted-foreground">{weekDays[index]}</p>
                <p className={`text-lg font-bold ${isToday(date) ? 'text-primary' : 'text-foreground'}`}>
                  {date.getDate()}
                </p>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="space-y-2">
            {timeSlots.map((time) => (
              <div key={time} className="grid grid-cols-8 gap-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-3 h-3 mr-2" />
                  {time}
                </div>
                {weekDates.map((date, index) => {
                  const slotAppointments = getAppointmentsForSlot(date, time);
                  return (
                    <div
                      key={index}
                      onClick={() => handleSlotClick(date, time)}
                      className={`min-h-16 p-2 rounded-xl border transition-all cursor-pointer ${
                        slotAppointments.length > 0
                          ? 'border-primary/30 bg-primary/5'
                          : 'border-border hover:border-primary/30 hover:bg-muted/50'
                      }`}
                    >
                      {slotAppointments.map((apt) => (
                        <div
                          key={apt.id}
                          className="text-xs p-1.5 rounded bg-primary/10 mb-1"
                        >
                          <p className="font-medium text-foreground truncate">{apt.patientName}</p>
                          <p className="text-muted-foreground truncate">{apt.type}</p>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </NeuCard>

      {/* New Appointment Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedSlot(null);
        }}
        title="Book Appointment"
        size="md"
      >
        <div className="space-y-4">
          {selectedSlot && (
            <div className="p-3 rounded-xl bg-muted/50 flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">{selectedSlot.time}</p>
                <p className="text-sm text-muted-foreground">{selectedSlot.date}</p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Select Patient</label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full neu-input px-4 py-3"
            >
              <option value="">Choose a patient...</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Select Doctor</label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="w-full neu-input px-4 py-3"
            >
              <option value="">Choose a doctor...</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Appointment Type</label>
            <select className="w-full neu-input px-4 py-3">
              <option value="">Select type...</option>
              <option value="checkup">Regular Checkup</option>
              <option value="cleaning">Dental Cleaning</option>
              <option value="filling">Filling</option>
              <option value="extraction">Extraction</option>
              <option value="consultation">Consultation</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <NeuButton variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </NeuButton>
            <NeuButton onClick={() => setShowModal(false)}>
              Book Appointment
            </NeuButton>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}