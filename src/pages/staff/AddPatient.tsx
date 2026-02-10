import { useState } from 'react';
import { Layout } from '@/components/common/Layout';
import { NeuCard } from '@/components/common/NeuCard';
import { NeuButton } from '@/components/common/NeuButton';
import { NeuInput } from '@/components/common/NeuInput';
import { doctors } from '@/data/mockData';
import { ChevronRight, ChevronLeft, Check, User, Phone, MapPin } from 'lucide-react';

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Contact Details', icon: Phone },
  { id: 3, title: 'Address & Doctor', icon: MapPin },
];

export default function AddPatient() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    assignedDoctor: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.firstName) newErrors.firstName = 'First name is required';
      if (!formData.lastName) newErrors.lastName = 'Last name is required';
      if (!formData.age) newErrors.age = 'Age is required';
      if (!formData.gender) newErrors.gender = 'Gender is required';
    } else if (currentStep === 2) {
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    } else if (currentStep === 3) {
      if (!formData.address) newErrors.address = 'Address is required';
      if (!formData.assignedDoctor) newErrors.assignedDoctor = 'Please assign a doctor';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep() && currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (validateStep()) {
      // Form submission logic would go here
      alert('Patient registered successfully!');
    }
  };

  return (
    <Layout role="staff" title="Register New Patient" subtitle="Complete all steps to register a new patient">
      <div className="max-w-2xl mx-auto">
        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center gap-3 ${
                  currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    currentStep > step.id
                      ? 'bg-success text-success-foreground'
                      : currentStep === step.id
                      ? 'bg-gradient-primary text-primary-foreground neu-button'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span className="font-medium hidden sm:block">{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-success' : 'bg-border'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Steps */}
        <NeuCard className="animate-fade-in">
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-display font-bold text-foreground mb-6">
                Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <NeuInput
                  label="First Name"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  error={errors.firstName}
                />
                <NeuInput
                  label="Last Name"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  error={errors.lastName}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <NeuInput
                  label="Age"
                  type="number"
                  placeholder="25"
                  value={formData.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  error={errors.age}
                />
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className={`w-full neu-input px-4 py-3 ${errors.gender ? 'ring-2 ring-destructive' : ''}`}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && <p className="text-sm text-destructive">{errors.gender}</p>}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-display font-bold text-foreground mb-6">
                Contact Details
              </h3>
              <NeuInput
                label="Phone Number"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                error={errors.phone}
              />
              <NeuInput
                label="Email Address"
                type="email"
                placeholder="john.doe@email.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                error={errors.email}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-display font-bold text-foreground mb-6">
                Address & Doctor Assignment
              </h3>
              <NeuInput
                label="Street Address"
                placeholder="123 Main Street"
                value={formData.address}
                onChange={(e) => updateField('address', e.target.value)}
                error={errors.address}
              />
              <div className="grid grid-cols-2 gap-4">
                <NeuInput
                  label="City"
                  placeholder="Boston"
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                />
                <NeuInput
                  label="State"
                  placeholder="MA"
                  value={formData.state}
                  onChange={(e) => updateField('state', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">Assign Doctor</label>
                <select
                  value={formData.assignedDoctor}
                  onChange={(e) => updateField('assignedDoctor', e.target.value)}
                  className={`w-full neu-input px-4 py-3 ${errors.assignedDoctor ? 'ring-2 ring-destructive' : ''}`}
                >
                  <option value="">Select a doctor</option>
                  {doctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} - {doc.specialization}
                    </option>
                  ))}
                </select>
                {errors.assignedDoctor && <p className="text-sm text-destructive">{errors.assignedDoctor}</p>}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <NeuButton
              variant="secondary"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </NeuButton>

            {currentStep < 3 ? (
              <NeuButton onClick={nextStep}>
                Next
                <ChevronRight className="w-4 h-4" />
              </NeuButton>
            ) : (
              <NeuButton onClick={handleSubmit}>
                <Check className="w-4 h-4" />
                Register Patient
              </NeuButton>
            )}
          </div>
        </NeuCard>
      </div>
    </Layout>
  );
}