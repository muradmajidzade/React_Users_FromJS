import { useEffect, useState } from "react";

export interface UserProps {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

export default function Users() {
    const [users, setUsers] = useState<UserProps[]>([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data));
    }, []);

    return (
        <div>
            <h1>Users</h1>
            {users.map((user) => (
                <div key={user.id}>
                    <h3>
                        {user.name} ({user.username})
                    </h3>
                    <p>
                        {user.email} · {user.phone}
                    </p>
                    <p>
                        {user.address.city}, {user.address.street}
                    </p>
                    <p>{user.company.name}</p>
                </div>
            ))}
        </div>
    );
}