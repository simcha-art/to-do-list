import { Route, Routes, BrowserRouter } from "react-router-dom";
import RegisterPage from "./pages/users/RegisterPage";
import UserDetailsPage from "./pages/users/UserDetailsPage";
import MissionsList from "./components/missions/MissionsList";
import DetailedMissionPage from "./pages/missions/DetailedMissionPage";
import UpdateMissionPage from "./pages/missions/UpdateMissionPage";
import NewMissionForm from "./components/missions/NewMissionForm";
import Layout from "./components/Layout";
import Protected from "./components/Protected";
import { useSetAtom } from "jotai";
import { UserAtom } from "./atoms/UserAtom";
import { useEffect, useState } from "react";
import GroupsPage from "./pages/groups/GroupsPage";
import { useAxios } from "./hooks/useAxios";
import type {  User } from "./types";
import {  Loader } from "@mantine/core";
import GroupDetailsPage from "./pages/groups/GroupDetailsPage";
import Welcome from "./components/Welcome";
import { missionsAtom } from "./atoms/MissionsAtom";
import GroupUsersPage from "./pages/groups/GroupUsersPage";
import GroupMemberMissionsList from "./components/groups/GroupMemberMissionsList";


function App() {
    const {fetchApi} = useAxios<User>()
    const [loading, setLoading] = useState<boolean>(true)
    const setUser = useSetAtom(UserAtom)
    const setMissions = useSetAtom(missionsAtom)
    useEffect(() => {
        fetchApi("/users/me", "GET", {})
        .then(user => {
            if (user) {
                setUser(user)
                setMissions(user.missions!)
            }
        })
        .catch(() => setUser({id: -1}))
        .finally(() => setLoading(false))
    }, [setLoading, setUser])
    
    if (loading) return <Loader />
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        {loading ? <Route element={<Loader />}/> : 
                        <>
                        <Route path="/" element={<Welcome />}/>
                        <Route path="/register" element={<RegisterPage />}/>
                        <Route element={<Protected/>}>
                            <Route path="/user-details" element={<UserDetailsPage />}/>
                            <Route path="/missions-list" element={<MissionsList />}/>
                            <Route path="/mission-details/:id" element={<DetailedMissionPage />}/>
                            <Route path="/update-mission/:id" element={<UpdateMissionPage />}/>
                            <Route path="/new-mission" element={<NewMissionForm />}/>
                            <Route path="/groups" element={<GroupsPage />}/>
                            <Route path="/group-details/:id" element={<GroupDetailsPage />}/>
                            <Route path="/my-group/users" element={<GroupUsersPage />}/>
                            <Route path="/my-group/user-missions/:id" element={<GroupMemberMissionsList />}/>
                        </Route>
                        </>
                        }

                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
