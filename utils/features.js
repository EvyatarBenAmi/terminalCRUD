import { question } from "readline-sync"
import { nanoid } from 'nanoid'

export function showTable(db) {
    console.table(db.users);
};
export function creatUser(db) {
    const name = question(`What your name: `);
    const role = question(`What your role: `);
    db.users.push({
        id: nanoid(5),
        username: name,
        role: role
    });
};
export function readByID(db) {
    const id = question(`Give me ID: `)
    console.log(db.users.filter((user) => user.id === id))
};
export function updateUser(db) {
    const id = question(`Give me ID : `)
    if (db.users.find((user) => user.id === id)) {
        const name = question(`What update name (Enter to skip): `);
        const role = question(`What update role (Enter to skip): `);
        if (name) {
            db.users.map((user) => {
                if (user.id === id) user.username = name
            });
        };
        if (role) {
            db.users.map((user) => {
                if (user.id === id) user.role = role
            });
        };
    }
    else{
        console.log(`Error ID`)
    };
};
export function deleteUser(db){
    const id = question(`Give me ID: `)
    const index = db.users.findIndex((user) => user.id === id)
    const confirm = question(`Confirm deletion (Y/N): `)
    if (confirm === `Y`){
        db.users.splice(index,1)
    console.log(`Done!`)
    };
};
export function searchByUsername(db){
    const text = question(`Give me partial text: `)
    const arrUsername = db.users.filter((user)=>{
        let result = user.username.includes(text)
        if (result){
            return user;
        };
    });
    console.log(arrUsername);
};