import React, { useEffect, useState } from "react";

export default function Example() {
    const [formData, setFormData] = useState({
        fname: "",
        lname: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: ""
    });
    const [profiles, setProfiles] = useState([]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/register", formData);
            alert("Profile created!");
            setFormData({
                fname: "",
                lname: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                state: "",
                zipCode: "",
                country: ""
            });
            fetchProfiles();
        } catch (error) {
            alert("Error creating profile.");
        }
    };

    const fetchProfiles = async () => {
        try {
            const response = await axios.get("/api/profiles");
            setProfiles(response.data);
        } catch (error) {
            console.error("Error fetching profiles:", error);
        }
    };

    useEffect(() => {
        fetchProfiles();
    }, []);

    return (
        <div className="home">
            <div className="container">
                <form onSubmit={handleSubmit} className="profile-form">
                    <input
                        type="text"
                        name="fname"
                        placeholder="First Name"
                        value={formData.fname}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="lname"
                        placeholder="Last Name"
                        value={formData.lname}
                        onChange={handleChange}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="zipCode"
                        placeholder="Zip Code"
                        value={formData.zipCode}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="country"
                        placeholder="Country"
                        value={formData.country}
                        onChange={handleChange}
                    />
                    <button type="submit">Submit</button>
                </form>

                <table className="profile-table">
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>City</th>
                            <th>State</th>
                            <th>Zip Code</th>
                            <th>Country</th>
                        </tr>
                    </thead>
                    <tbody>
                        {profiles.map((profile) => (
                            <tr key={profile.id}>
                                <td>{profile.fname}</td>
                                <td>{profile.lname}</td>
                                <td>{profile.email}</td>
                                <td>{profile.phone}</td>
                                <td>{profile.address}</td>
                                <td>{profile.city}</td>
                                <td>{profile.state}</td>
                                <td>{profile.zip_code}</td>
                                <td>{profile.country}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
