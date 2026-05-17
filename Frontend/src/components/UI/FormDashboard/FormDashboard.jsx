import { useState } from "react";

function FormDashboard({ setIsDraft }) {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const handleBadge = (e) => {

        const { name, value } = e.target;

        const updatedForm = {
            ...formData,
            [name]: value
        };

        setFormData(updatedForm);

        const hasData =
            updatedForm.email !== "" ||
            updatedForm.password !== "";

        setIsDraft(hasData);
    }
    return (
        <>
            <div className="container">
                <form>
                    <div className="mb-3">
                        <label for="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleBadge} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>
                    <div className="mb-3">
                        <label for="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleBadge} className="form-control" id="exampleInputPassword1" />
                    </div>
                    <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                        <label className="form-check-label" for="exampleCheck1">Check me out</label>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
        </>
    )
}

export default FormDashboard;