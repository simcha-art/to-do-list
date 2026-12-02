import { Button } from "@mantine/core"
import { useAxios } from "../../hooks/useAxios"
import type { Group } from "../../types"
import type { Feild } from "../generics/GenericForm"
import GenericForm from "../generics/GenericForm"
import GenericFormCard from "../generics/GenericFormCard"
import { handleGroups } from "../../atoms/GroupsAtom"


function NewGroup({onCancel}: {onCancel: () => void}) {
    const {loading, error, fetchApi} = useAxios<Group>()
    const {addGroup} = handleGroups()
    const fields: Feild[] = [
        {feildName: "name", initialValue: "", label: "Group name", type: "text", placeHolder: "Enter group's name"},
        {feildName: "admin_email", initialValue: "", label: "Admin email", type: "email", placeHolder: "Enter admin's email"}
    ]
    async function handleSubmit(values: {name: string, admin_email: string}) {
        const newGroup = await fetchApi(`/groups`, "POST", values)
        if (newGroup) {
          addGroup(newGroup)
          onCancel()
        }
    }
    const form = <GenericForm fields={fields} buttonTitle="Create the group" error={error} loading={loading} onSubmit={handleSubmit} successMessage="The group created successfully"/>
    const CancelButton = <Button onClick={onCancel}>Cancel</Button>
  return (
    <GenericFormCard form={form} title="New Group" addButton={CancelButton}/>
  )
}

export default NewGroup