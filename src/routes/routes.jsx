import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LandingPage from "../Pages/LandingPage/LandingPage";
import CVFlowchart from "../Pages/CVFlow/CVFlowchart";
import SignupForm from "../Pages/SignUp/SignupLogin";
import ChoosePlan from "../Pages/ChoosePlan/ChoosePlan";
import RegionSelection from "../Pages/RegionSelect/RegionSelect";
import ResumeParse from "../Pages/ResumeParse/ResumeParse";
import ChooseTemplatePage from "../Pages/ChooseTemplate/ChooseTemplate";
// import TemplateOne from "../Pages/Templates/TemplateOne";
// import Template2 from "../components/Templates/template2/template2";
// import Template3 from "../components/Templates/template3/template3";
import ResumeForm from "../Pages/CVForm/ResumeForm";
import LoginForm from "../Pages/LoginPage/LoginPage";
import Uploadresume from "../Pages/UplodeResume/Uploadresume";
import Resumeconfirm from "../Pages/Resumeuploadconfirm/Resumeconfirm";
import Resumefinal from "../Pages/ResumeFinal/Resume_FinalModal/Resume_FinalMode";
import Finishingintro from "../Pages/ResumeFinal/Finishingintro/Finishingintro";
import ResumeFormdesign from "../Pages/ResumeFinal/Resume_FinalDesign/Resume_FinalDesign";
import ResumeFlowChoice from "../Pages/ResumeFlowChoice/ResumeFlowChoice";
import Resume_Dashbord from "../Pages/ResumeFinal/Resume_Dashbord/Resume_Dashbord";
import PrivateRoute from "../utils/PrivateRoutre";
import PublicLandingWrapper from "../utils/PublicLandingWrapper ";
import Admin_MyAccount from "../Pages/ResumeFinal/AdminPage/AdminPage";
// import ScrollToTop from "./ScrollToTop";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <PublicLandingWrapper>
              <LandingPage />
            </PublicLandingWrapper>
          }
        />
        {/* <Route path="/Homepage" element={<LandingPage />} /> */}
        <Route path="/cv-flowchart" element={<CVFlowchart />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/LoginPage" element={<LoginForm />} />
        <Route path="/choose-plan" element={<ChoosePlan />} />
        <Route element={<PrivateRoute />}>
          <Route path="/region-selection" element={<RegionSelection />} />
          <Route
            path="/Choose-your-resumeflow"
            element={<ResumeFlowChoice />}
          />
          <Route path="/Upload-resume" element={<Uploadresume />} />
          <Route path="/resume-confirm" element={<Resumeconfirm />} />
          <Route path="/ResumeParsing" element={<ResumeParse />} />
          <Route path="/ChooseTemplate" element={<ChooseTemplatePage />} />
          <Route
            path="/resume-form/:section/:subStep?"
            element={<ResumeForm />}
          />
          <Route
            path="/resume-final-part/Resume-ready"
            element={<Finishingintro />}
          />
          <Route path="/resume-final-part" element={<Resumefinal />} />
          <Route path="/resume-final-design" element={<ResumeFormdesign />} />
          <Route path="/resume-dashboard" element={<Resume_Dashbord />} />
          <Route path="/admin/user-plans" element={<Admin_MyAccount />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
