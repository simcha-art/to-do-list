import { Button } from "@mantine/core"
import { useAxios } from "../../hooks/useAxios"
import type { Group, User } from "../../types"
import type { Feild } from "../generics/GenericForm"
import GenericForm from "../generics/GenericForm"
import GenericFormCard from "../generics/GenericFormCard"
import { useNavigate } from "react-router-dom"


function NewGroup() {
    const navigate = useNavigate()
    const {loading, error, fetchApi} = useAxios<Group | User>()
    const feilds: Feild[] = [
        {feildName: "name", initialValue: "", label: "Group name", type: "text", placeHolder: "Enter group's name"},
        {feildName: "admin_email", initialValue: "", label: "Admin email", type: "email", placeHolder: "Enter admin's email"}
    ]
    async function handleSubmit(valuse: {name: string, admin_email: string}) {
        const user = await fetchApi(`/users/${valuse.admin_email}`, "GET", {})
        fetchApi(`/groups`, "POST", {name: valuse.name, admin_id: user?.id})

    }
    const form = <GenericForm feilds={feilds} buttonTitle="Create the group" error={error} loading={loading} onSubmit={handleSubmit}/>
    const CancleButton = <Button onClick={() => {navigate("/admin-groups")}}>Cancle</Button>
  return (
    <GenericFormCard form={form} title="New Group" addButton={CancleButton}/>
  )
}

export default NewGroup