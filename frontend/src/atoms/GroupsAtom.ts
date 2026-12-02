import {atom, useAtom } from "jotai"
import type { Group } from "../types"

const groupsAtom = atom<Group[]>([])


function handleGroups() {
    const [groups, setGroups] = useAtom(groupsAtom)
    function addGroup(new_group: Group) {
        setGroups([...groups, new_group])
    }
    function removeGroup(group_id: number){
            setGroups([...groups.filter(g => g.id !== group_id)])
        }
    function updateGroup(updatedGroup: Group) {
            const [groups, setGroups] = useAtom(groupsAtom)
            setGroups([...groups.map(g => g.id === updatedGroup.id ? updatedGroup : g)])
        }
    return {addGroup, removeGroup, updateGroup}
    }






export {groupsAtom, handleGroups}