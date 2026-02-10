import { useState } from 'react';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { Modal } from '@/components/common/Modal';
import { toothData } from '@/data/mockData';
import { Save } from 'lucide-react';

interface ToothInfo {
  id: string;
  name: string;
  status: string;
}

export default function DentalChart() {
  const [selectedTooth, setSelectedTooth] = useState<ToothInfo | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [treatment, setTreatment] = useState('');
  const [notes, setNotes] = useState('');

  const handleToothClick = (tooth: ToothInfo) => {
    setSelectedTooth(tooth);
    setShowModal(true);
    setTreatment('');
    setNotes('');
  };

  const getToothColor = (status: string) => {
    switch (status) {
      case 'treated':
        return 'fill-success stroke-success/70';
      case 'pending':
        return 'fill-warning stroke-warning/70';
      default:
        return 'fill-muted stroke-muted-foreground/30';
    }
  };

  // Upper teeth (11-18, 21-28)
  const upperRight = toothData.filter((t) => t.id.startsWith('1'));
  const upperLeft = toothData.filter((t) => t.id.startsWith('2'));
  const lowerLeft = toothData.filter((t) => t.id.startsWith('3'));
  const lowerRight = toothData.filter((t) => t.id.startsWith('4'));

  const ToothComponent = ({ tooth, index, isUpper }: { tooth: ToothInfo; index: number; isUpper: boolean }) => (
    <button
      onClick={() => handleToothClick(tooth)}
      className="group relative"
    >
      <svg
        width="40"
        height="50"
        viewBox="0 0 40 50"
        className={`tooth transition-all duration-200 hover:scale-110 ${getToothColor(tooth.status)}`}
      >
        {isUpper ? (
          // Upper tooth shape (root at top)
          <path
            d="M20 2 C15 2 10 5 8 12 C6 19 6 28 10 35 C14 42 18 46 20 48 C22 46 26 42 30 35 C34 28 34 19 32 12 C30 5 25 2 20 2 Z"
            strokeWidth="2"
          />
        ) : (
          // Lower tooth shape (root at bottom)
          <path
            d="M20 48 C15 48 10 45 8 38 C6 31 6 22 10 15 C14 8 18 4 20 2 C22 4 26 8 30 15 C34 22 34 31 32 38 C30 45 25 48 20 48 Z"
            strokeWidth="2"
          />
        )}
      </svg>
      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-muted-foreground group-hover:text-primary transition-colors">
        {tooth.id}
      </span>
    </button>
  );

  return (
    <Layout role="doctor" title="Dental Chart" subtitle="Interactive tooth chart for treatment planning">
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Chart Legend */}
        <NeuCard>
          <h3 className="text-lg font-display font-bold text-foreground mb-4">Legend</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-muted border-2 border-muted-foreground/30" />
              <span className="text-sm text-foreground">Normal</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-success border-2 border-success/70" />
              <span className="text-sm text-foreground">Treated</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-warning border-2 border-warning/70" />
              <span className="text-sm text-foreground">Needs Treatment</span>
            </div>
          </div>

          <div className="mt-8">
            <h4 className="text-sm font-medium text-muted-foreground mb-3">Statistics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Teeth</span>
                <span className="font-medium text-foreground">{toothData.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Treated</span>
                <span className="font-medium text-success">{toothData.filter((t) => t.status === 'treated').length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pending</span>
                <span className="font-medium text-warning">{toothData.filter((t) => t.status === 'pending').length}</span>
              </div>
            </div>
          </div>
        </NeuCard>

        {/* Dental Chart */}
        <NeuCard className="lg:col-span-3">
          <h3 className="text-lg font-display font-bold text-foreground mb-6 text-center">
            Adult Dental Chart
          </h3>

          <div className="flex flex-col items-center gap-8">
            {/* Upper Jaw */}
            <div className="space-y-4">
              <p className="text-center text-sm font-medium text-muted-foreground">Upper Jaw</p>
              <div className="flex gap-2 justify-center">
                {/* Upper Right */}
                <div className="flex gap-1">
                  {upperRight.map((tooth, index) => (
                    <ToothComponent key={tooth.id} tooth={tooth} index={index} isUpper={true} />
                  ))}
                </div>
                <div className="w-px bg-border mx-2" />
                {/* Upper Left */}
                <div className="flex gap-1">
                  {upperLeft.map((tooth, index) => (
                    <ToothComponent key={tooth.id} tooth={tooth} index={index} isUpper={true} />
                  ))}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-border" />

            {/* Lower Jaw */}
            <div className="space-y-4">
              <div className="flex gap-2 justify-center">
                {/* Lower Right */}
                <div className="flex gap-1">
                  {lowerRight.map((tooth, index) => (
                    <ToothComponent key={tooth.id} tooth={tooth} index={index} isUpper={false} />
                  ))}
                </div>
                <div className="w-px bg-border mx-2" />
                {/* Lower Left */}
                <div className="flex gap-1">
                  {lowerLeft.map((tooth, index) => (
                    <ToothComponent key={tooth.id} tooth={tooth} index={index} isUpper={false} />
                  ))}
                </div>
              </div>
              <p className="text-center text-sm font-medium text-muted-foreground">Lower Jaw</p>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8">
            Click on any tooth to add treatment details
          </p>
        </NeuCard>
      </div>

      {/* Tooth Treatment Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Tooth ${selectedTooth?.id}`}
        size="md"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Tooth Name</p>
            <p className="font-medium text-foreground">{selectedTooth?.name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Current Status</p>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
              selectedTooth?.status === 'treated'
                ? 'bg-success/20 text-success'
                : selectedTooth?.status === 'pending'
                ? 'bg-warning/20 text-warning'
                : 'bg-muted text-muted-foreground'
            }`}>
              {selectedTooth?.status === 'treated' ? 'Treated' : selectedTooth?.status === 'pending' ? 'Needs Treatment' : 'Normal'}
            </span>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Treatment Type
            </label>
            <select
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              className="w-full neu-input px-4 py-3 text-sm"
            >
              <option value="">Select treatment...</option>
              <option value="filling">Filling</option>
              <option value="extraction">Extraction</option>
              <option value="root_canal">Root Canal</option>
              <option value="crown">Crown</option>
              <option value="cleaning">Professional Cleaning</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add treatment notes..."
              className="w-full h-24 p-4 rounded-xl neu-input resize-none focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <NeuButton variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </NeuButton>
            <NeuButton onClick={() => setShowModal(false)}>
              <Save className="w-4 h-4" />
              Save Treatment
            </NeuButton>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}