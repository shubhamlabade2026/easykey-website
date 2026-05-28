import { Routes, Route } from "react-router-dom";

import Home from "../Pages/home";
import Overview from "../Pages/overview";
import Monitoring from "../Pages/monitoring";
import Analytics from "../Pages/analytics";
import Workflows from "../Pages/workflows";
import FieldOperations from "../Pages/field-operations";
import Reporting from "../Pages/reporting";
import About from "../Pages/about";
import Contact from "../Pages/contact";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/overview" element={<Overview />} />
      <Route path="/monitoring" element={<Monitoring />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/workflows" element={<Workflows />} />
      <Route path="/field-operations" element={<FieldOperations />} />
      <Route path="/reporting" element={<Reporting />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default AppRoutes;