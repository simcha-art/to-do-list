import { useAtomValue } from 'jotai'
import { UserAtom } from '../../atoms/UserAtom'
import GroupUsersList from '../../components/groups/GroupUsersList'
import { Alert, Container, Title } from '@mantine/core'
import AddUserToGroup from '../../components/groups/AddUserToGroup'

function GroupUsersPage() {
    const user = useAtomValue(UserAtom)
    console.log(user.managed_group)
    if (!user.managed_group) {
        return <Alert color='red'>Oop's, You don't have any group 🤭</Alert>
    }
  return (
    <Container p={'lg'}>
      <Title mb={"lg"} order={2}>{user.managed_group.name}</Title>
      <AddUserToGroup />
      <GroupUsersList managed_group={user.managed_group}/>
    </Container>
  )
}

export default GroupUsersPage