import React, { useEffect } from 'react'
import Header from '../Comane/Header'
import { useDispatch, useSelector } from 'react-redux'
import { useGetAdminQuery } from '../Slice/adminApi';
import { Link } from 'react-router-dom';

function AdminManage() {

    const {
        data,
        isLoading,
        isError,
        error,
        refetch
    } = useGetAdminQuery();

    return (
        <div>
            <Header />
            <div className="container">
                <table className="table text-center">
                    <thead>
                        <tr>
                            <th scope="col">#id</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data && data.map((test) => {
                                console.log(test)
                                return (
                                    <tr>
                                        <td>{test.id}</td>
                                        <td>{test.name}</td>
                                        <td>{test.email}</td>
                                        <td>
                                            <button className='btn btn-info'>View</button>
                                            <Link className='btn btn-success mx-2'  >Edit</Link>
                                            <button className='btn btn-danger' >delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>

            </div>
        </div>
    )
}

export default AdminManage