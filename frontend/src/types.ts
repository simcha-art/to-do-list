type Role = "user" | "p_admin" | "group_admin"

export interface User {
    id: number,
    name?: string,
    email?: string, 
    password?: string,
    role?: Role
    missions?: Mission[]
    managed_group?: Group
}



export interface Mission {
    id: number,
    title: string,
    desc: string,
    date: Date | string,
    is_finished: boolean,
    created_at: string,
    user_id: number
}

export interface Group {
    id: number,
    admin_id?: number,
    name: string,
    admin: User,
    users: User[]
}

