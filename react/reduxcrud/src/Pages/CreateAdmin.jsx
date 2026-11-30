
import React, { useState } from "react";
import { useCreateAdminMutation } from "../Slice/adminApi";
import Header from "../Comane/Header";
import { useNavigate } from "react-router-dom";


function CreateAdmin() {

    const redirect = useNavigate()
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [createAdmin, { isLoading }] = useCreateAdminMutation();

    const handleSubmit = async (e) => {

        e.preventDefault();

        const adminData = {
            name: name,
            email: email
        };

        try {

            const res = await createAdmin(adminData).unwrap();

            alert("Admin Created Successfully!");

            setName("");
            setEmail("");
            redirect("/admin")
            console.log(res);

        } catch (error) {

            console.log(error);
            alert("Something went wrong!");

        }
    };

    return (

        <div>
            <Header />
            <h2>Create Admin</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Creating..." : "Create Admin"}
                </button>

            </form>

        </div>
    );
}

export default CreateAdmin;
