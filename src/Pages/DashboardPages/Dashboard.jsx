import{ Routes, Route } from "react-router-dom";
import Footer from "../../components/Dashboard/Footer/Footer";
import Navbar from "../../components/Dashboard/Navbar/Navbar";
import Sidebar from "../../components/Dashboard/Sidebar/Sidebar";
import HomeDashboard from "./HomeDashboard";
import Users from "./Users";
// import Projects from "./Projects";
// import Developer from "./Developer";
// import CMS from "./WebsiteCMS";
// import LiveChat from "./LiveChat";
import TableDashboard from "../../components/UI/TableDashboard/TableDashboard";
import FormDashboard from "../../components/UI/FormDashboard/FormDashboard";

function Dashboard(){
    return(
        <>
            <Navbar adminName="Farah"/>
            <div className="d-flex">
                <Sidebar/>
                <main className="bg-light flex-grow-1 p-4">
                    <Routes>
                        <Route path="/" element={<HomeDashboard/>}/>
                        <Route path="/users" element={<Users/>}>
                        {/* First Child */}
                            <Route index element={<TableDashboard /> } />
                        {/* Second Child */}
                            <Route path="add" element={<FormDashboard />} />
                        </Route>
                        {/* <Route path="/projects" element={<Projects/>}/> */}
                        {/* <Route path="/developer" element={<Developer/>}/>
                        <Route path="/cms" element={<CMS/>}/>
                        <Route path="/live-chat" element={<LiveChat/>}/> */}
                    </Routes>
                </main>
            </div>
            <Footer/>
        </>
    );
}

export default Dashboard