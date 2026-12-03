import CardsList from "../generics/CardsList";
import GroupUserCard from "./GroupUserCard";
import type { Group } from "../../types";

function GroupUsersList({ managed_group }: { managed_group: Group }) {
    return (
        <CardsList
            CardElement={GroupUserCard}
            dataList={managed_group.users}
            error=""
            loading={false}
            title={`${managed_group.name}'s group members`}
        />
    );
}

export default GroupUsersList;
