import { Link } from 'react-router-dom';
import { NeuCard } from '@/components/common/NeuCard';
import { Shield, Stethoscope, UserCheck } from 'lucide-react';

const roles = [
  {
    id: 'admin',
    title: 'Administrator',
    description: 'Manage patients, doctors, and view complete hospital data',
    icon: Shield,
    path: '/admin',
    color: 'from-primary to-primary/80',
    features: ['Patient Management', 'Doctor Assignment', 'Billing Overview', 'Reports'],
  },
  {
    id: 'doctor',
    title: 'Doctor / Dentist',
    description: 'View assigned patients, update treatments, and manage dental charts',
    icon: Stethoscope,
    path: '/doctor',
    color: 'from-success to-success/80',
    features: ['My Patients', 'Treatment Notes', 'Dental Charts', 'Prescriptions'],
  },
  {
    id: 'staff',
    title: 'Receptionist',
    description: 'Register patients, manage appointments, and handle check-ins',
    icon: UserCheck,
    path: '/staff',
    color: 'from-warning to-warning/80',
    features: ['Patient Registration', 'Appointments', 'Visit Status', 'Check-in/out'],
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-mesh flex flex-col">
      {/* Header */}
      <header className="py-8 px-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-float animate-float">
            <span className="text-3xl">🦷</span>
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-gradient">DentalCare Pro</h1>
            <p className="text-muted-foreground">Hospital Management System</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-16">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Welcome Back
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Select your role to access the dental hospital management system
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl w-full">
          {roles.map((role, index) => (
            <Link
              key={role.id}
              to={role.path}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <NeuCard hover className="h-full relative overflow-hidden">
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${role.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <role.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-foreground mb-2">
                  {role.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {role.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {role.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Arrow */}
                <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </NeuCard>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>© 2024 DentalCare Pro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
