import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Footer from "../../components/Dashboard/Footer/Footer";
import Navbar from "../../components/Dashboard/Navbar/Navbar";
import Sidebar from "../../components/Dashboard/Sidebar/Sidebar";
import HomeDashboard from "./HomeDashboard";
import Users from "./Users";
import Projects from "./Projects";
import Developer from "./Developer";
import CMS from "./WebsiteCMS";
import LiveChat from "./LiveChat";
import TableDashboard from "../../components/UI/TableDashboard/TableDashboard";
import FormDashboard from "../../components/UI/FormDashboard/FormDashboard";

function Dashboard() {

    const [UserDraft, setUserDraft] = useState(false);
    const [ProjectDraft, setProjectDraft] = useState(false);
    const [DeveloperDraft, setDeveloperDraft] = useState(false);

    return (
        <>
            <Navbar adminName="Farah Nagaty" />
            <div className="d-flex">
                <Sidebar UserDraft={UserDraft} ProjectDraft={ProjectDraft} DeveloperDraft={DeveloperDraft} />
                <main className="bg-light flex-grow-1 p-4">
                    <Routes>
                        <Route path="/" element={<HomeDashboard />} />
                        <Route path="/users" element={<Users />}>
                            {/* First Child */}
                            <Route index element={<TableDashboard PageTitle="Users"
                                ButtonText="Add New User" />} />
                            {/* Second Child */}
                            <Route path="add" element={<FormDashboard setIsDraft={setUserDraft} />} />
                        </Route>
                        <Route path="/projects" element={<Projects />} >
                            {/* First Child */}
                            <Route index element={<TableDashboard PageTitle="Projects"
                                ButtonText="Add New Project" />} />
                            {/* Second Child */}
                            <Route path="add" element={<FormDashboard setIsDraft={setProjectDraft} />} />
                        </Route>
                        <Route path="/developer" element={<Developer />} >
                            {/* First Child */}
                            <Route index element={<TableDashboard PageTitle="Developer"
                                ButtonText="Add New Developer" />} />
                            {/* Second Child */}
                            <Route path="add" element={<FormDashboard setIsDraft={setDeveloperDraft} />} />
                        </Route>
                        <Route path="/cms" element={<CMS />} />
                        <Route path="/live-chat" element={<LiveChat />} />
                    </Routes>
                </main>
            </div>
            <Footer />
        </>
    );
}

export default Dashboard