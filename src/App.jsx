import './App.css'
import AppRoutes from "./routes/routes";
import { ResumeProvider } from "./context/ResumeContext"; 

function App() {
  return (
    <div>
       <ResumeProvider> 
      <AppRoutes />
    </ResumeProvider>
    </div>
  );
}

export default App;
