import { useState, useEffect } from "react";
import axios from "axios";

function Datalist() {
    const [data, setData] = useState([]);

    const Api = "https://dummyjson.com/users";

    useEffect(() => {
        const fetchData = async () => {
            const resp = await axios.get(Api);
            setData(resp.data.users);
        };

        fetchData();
    }, []);

    return (
        <>
            <h3>Data Table</h3>

            <table border="2" cellPadding="10">
                <thead>
                    <tr className="row">
                        <th>No</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>State</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((d, index) => {
                        return (
                            <tr className="row2" key={d.id}>
                                <td>{index + 1}</td>
                                <td>{d.firstName}</td>
                                <td>{d.lastName}</td>
                                <td>{d.age}</td>
                                <td>{d.gender}</td>
                                <td>{d.email}</td>
                                <td>{d.address.city}</td>
                                <td>{d.address.state}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </>
    );
}

export default Datalist;
