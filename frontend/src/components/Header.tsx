import { AppShell, Button, Group, NavLink, Text } from "@mantine/core"
import { useAtomValue, useSetAtom } from "jotai"
import { NavLink as RouterLink, useNavigate } from "react-router-dom"
import { UserAtom } from "../atoms/UserAtom"
import Popup from "./generics/Popup"
import LoginPage from "../pages/users/LoginPage"
import { useDisclosure } from "@mantine/hooks"

function Header() {
    const [opened, {open, close}] = useDisclosure(false)
    const setUser = useSetAtom(UserAtom)
    const navigate = useNavigate()
    const is_logged = localStorage.getItem("token")
    const role = useAtomValue(UserAtom).role
    function logout(){
        setUser({id: -1})
        localStorage.removeItem("token")
        close()
        navigate("/")
        
    }
  return (
    <AppShell.Header p={"sm"}>
        <Group justify="space-between" h={"100%"} align="center">
            <Text fw={700} size="xl">My To-dos</Text>
            {
                is_logged ?
                <>
                <Group gap={"md"} >
                    <NavLink label="missions-list" component={RouterLink} to={"/missions-list"} w={"auto"}/>
                    <NavLink label="New" component={RouterLink} to={"/new-mission"} w={"auto"}/>
                    <NavLink label="My profile" component={RouterLink} to={"/user-details"} w={"auto"}/> 
                    {role === "p_admin" && <NavLink label="Groups" component={RouterLink} to={"/groups"} w={"auto"}/> }
                    {role === "group_admin" && <NavLink label="My group" component={RouterLink} to={"/my-group/users"} w={"auto"}/> }
                </Group>
                <Button onClick={logout}>Logout</Button> 
                </>
                :
                <Popup open={open} close={close} opened={opened} buttonMessage="Login">
                    <LoginPage />
                </Popup>
            }
        </Group>
    </AppShell.Header>
  )
}

export default Header