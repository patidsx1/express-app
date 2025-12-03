import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteUser, setAllUsers, setloading } from './userSlice';
import { deleteUserApi, fetchAllUsersApi } from './userService';
import Navbar from '../../components/Navbar';

export const Users = () => {
    const dispatch = useDispatch();
    const { users, loading } = useSelector(state => state.users);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                dispatch(setloading(true));
                const {data }= await fetchAllUsersApi();
                dispatch(setAllUsers(data));
                 dispatch(setloading(false))
            } catch (err) {
                dispatch(setloading(false));
            }
        };

        fetchUsers();

    }, [dispatch])

    const handleDelete = async (id) => {
        try {
            dispatch(setloading(true))
            const {data} = await deleteUserApi(id);
            dispatch(deleteUser(data))
            dispatch(setloading(false))
        }
        catch (err) {
            dispatch(setloading(false))
        }

    }
    return (
        <div>
            <Navbar />
            <h2>Users List</h2>
            {loading && <div>loading....</div>}
            <ul>
                {users.map((user, index) => (
                    <li key={user._id}>{user.name}
                        <Link to={`/users/edit/${user._id}`}> Edit</Link>
                        <button onClick={() => handleDelete(user._id)}>delete</button>
                    </li>

                ))}
            </ul>
        </div>
    )
}
