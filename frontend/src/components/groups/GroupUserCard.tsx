import { Button, Stack, Text, Title } from '@mantine/core'
import type { User } from '../../types'
import GenericCard from '../generics/GenericCard'
import { useNavigate } from 'react-router-dom'


function GroupUserCard({item}: {item: User}) {
    const navigate = useNavigate()
  return (
    <GenericCard>
        <Stack>
            <Title order={3}>{item.name}</Title>
            <Text>Completed: {item.missions?.filter(m => m.is_finished).length}</Text>
            <Text>Pending: {item.missions?.filter(m => !m.is_finished).length}</Text>
            <Button onClick={() => navigate(`/my-group/user-missions/${item.id}`)}>Show missions</Button>
        </Stack>
    </GenericCard>
  )
}

export default GroupUserCard