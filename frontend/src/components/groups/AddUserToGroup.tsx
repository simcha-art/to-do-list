import { useAtom } from "jotai"
import { useAxios } from "../../hooks/useAxios"
import GenericForm, { type Feild } from "../generics/GenericForm"
import GenericFormCard from "../generics/GenericFormCard"
import Popup from "../generics/Popup"
import { UserAtom } from "../../atoms/UserAtom"
import { useDisclosure } from "@mantine/hooks"
import type { User } from "../../types"

interface ValuseProps {
    user_email: string,
    group_id?: number
}

function AddUserToGroup() {
    const [opened, {open, close}] = useDisclosure(false)
    const [admin, setAdmin] = useAtom(UserAtom)
    const {error, loading, fetchApi} = useAxios<User>()
    const fileds: Feild[] = [
        {feildName: "user_email", initialValue: "", label: "User Email", type: "email", placeHolder: "Enter user email"}
    ]
    async function handleSubmit(values: ValuseProps) {
        values.group_id = admin.managed_group?.id
        const updated_admin = await fetchApi("/groups/add-user", "PUT", values)
        if (updated_admin) {
            setAdmin(updated_admin)
        }
        close()
    }

    const form = <GenericForm fields={fileds} buttonTitle="Send" error={error} loading={loading} onSubmit={handleSubmit}/>
  return (
    <Popup opened={opened} open={open} close={close} buttonMessage="+ Add user">
        <GenericFormCard form={form} title="Add user"/>
    </Popup>
  )
}

export default AddUserToGroup