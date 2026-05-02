import Footer from "../components/Dashboard/Footer/Footer";
import Navbar from "../components/Dashboard/Navbar/Navbar";
import Sidebar from "../components/Dashboard/Sidebar/Sidebar";

function Dashboard(){
    return(
        <>
            <Navbar adminName="Farah"/>
            <div className="d-flex">
                <Sidebar/>
                <main className="bg-light flex-grow-1 p-4">
                    Test Main Component
                </main>
            </div>
            <Footer/>
        </>
    );
}

export default Dashboard