import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import PatientList from "./pages/admin/PatientList";
import PatientProfile from "./pages/admin/PatientProfile";

// Doctor Pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import MyPatients from "./pages/doctor/MyPatients";
import TreatmentNotes from "./pages/doctor/TreatmentNotes";
import DentalChart from "./pages/doctor/DentalChart";

// Staff Pages
import StaffDashboard from "./pages/staff/StaffDashboard";
import AddPatient from "./pages/staff/AddPatient";
import AppointmentScheduler from "./pages/staff/AppointmentScheduler";
import VisitStatus from "./pages/staff/VisitStatus";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/patients" element={<PatientList />} />
          <Route path="/admin/patients/:id" element={<PatientProfile />} />
          
          {/* Doctor Routes */}
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/doctor/patients" element={<MyPatients />} />
          <Route path="/doctor/patients/:id" element={<MyPatients />} />
          <Route path="/doctor/treatments" element={<TreatmentNotes />} />
          <Route path="/doctor/chart" element={<DentalChart />} />
          
          {/* Staff Routes */}
          <Route path="/staff" element={<StaffDashboard />} />
          <Route path="/staff/add-patient" element={<AddPatient />} />
          <Route path="/staff/appointments" element={<AppointmentScheduler />} />
          <Route path="/staff/status" element={<VisitStatus />} />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
