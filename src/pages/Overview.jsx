
import Awards from "../components/Awards";
import Certificates from "../components/Certifications";
import FinancialHighlights from "../components/FinancialHighlights";
import Footer from "../components/Footer";
import Header from "../components/Header"; // لاحظ المسار
import Hero from "../components/Hero"; // لاحظ المسار
import NavigationTabs from "../components/NavigationTabs"; // لاحظ المسار
import Performance from "../components/Performance"

export default function Overview() {
  return (
    <>
      <Header />  
      <div className="header-spacer" />
     <Hero/>

     <div className="content-background">

         <NavigationTabs/>
         <Performance/>
         <Awards/>
        <div className="certificates-wrapper">
         <Certificates/>
        </div>
         <FinancialHighlights/>
    </div>
    <Footer/>
    </>
  );
}