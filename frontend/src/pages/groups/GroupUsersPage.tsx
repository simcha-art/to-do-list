import { useAtomValue } from 'jotai'
import { UserAtom } from '../../atoms/UserAtom'
import GroupUsersList from '../../components/groups/GroupUsersList'
import { Alert } from '@mantine/core'

function GroupUsersPage() {
    const user = useAtomValue(UserAtom)
    console.log(user.managed_group)
    if (!user.managed_group) {
        return <Alert color='red'>Oop's, You don't have any group 🤭</Alert>
    }
  return (
    <GroupUsersList managed_group={user.managed_group}/>
  )
}

export default GroupUsersPage