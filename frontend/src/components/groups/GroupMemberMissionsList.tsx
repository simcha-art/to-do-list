import { useAtomValue } from "jotai";
import { UserAtom } from "../../atoms/UserAtom";
import { useParams } from "react-router-dom";
import CardsList from "../generics/CardsList";
import GroupMemberMissionCard from "./GroupMemberMissionCard";

function GroupMemberMissionsList() {
    const { id } = useParams();
    const admin = useAtomValue(UserAtom);
    const user = admin.managed_group?.users.find((u) => u.id === Number(id));
    return (
        <CardsList
            CardElement={GroupMemberMissionCard}
            dataList={user?.missions ?? []}
            error=""
            loading={false}
            title={`${user?.name}'s missions`}
        />
    );
}

export default GroupMemberMissionsList;
