import React from "react";

function User({ user }) {
    return(
        <div>
            <b>{user.userid}</b> <span>({user.name})</span>
        </div>
    )
        
}


function UserList() {
    const users = [
        {
            id: 1,
            userid: "apple",
            name: "김사과",
            email: "student-f6bcd818@example.com"
        },
        {
            id: 2,
            userid: "banana",
            name: "반하나",
            email: "student-ac8d6b5a@example.com"
        },
        {
            id: 3,
            userid: "orange",
            name: "오렌지",
            email: "student-d4054f12@example.com"
        }
    ]

    return (
        <div>
            <div>
                <b>{users[0].userid}</b> <span>({users[0].name})</span>
            </div>
            <div>
                <b>{users[1].userid}</b> <span>({users[1].name})</span>
            </div>
            <div>
                <b>{users[2].userid}</b> <span>({users[2].name})</span>
            </div>

            <User user={users[0]}/>
            <User user={users[1]}/>
            <User user={users[2]}/>

            {
                users.map((user) => (
                    <User user={user} key={user.id}/>
                ))
            }
        </div>
    )
}

export default UserList