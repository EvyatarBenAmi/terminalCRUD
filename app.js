import { showTable, creatUser, readByID, updateUser, deleteUser, searchByUsername } from "./utils/features.js";
import { DB } from "./dataBase/DB.js"
import { question, questionInt } from "readline-sync";

function app() {
    let run = true
    while (run) {
        const choice = questionInt(` 1.show all users: \n 2.Create user: \n 3.Search user by ID: \n 4.Search by username: \n 5.Update user: \n 6.Delete user: \n 7.Exit: \n choice: `)
        switch (choice) {
            case 1:
                showTable(DB)
                break;
            case 2:
                creatUser(DB)
                break;
            case 3:
                readByID(DB)
                break;
            case 4:
                searchByUsername(DB);
                break;
            case 5:
                updateUser(DB);
                break;
            case 6:
                deleteUser(DB);
                break;
            case 7:
                run = false
        };
    };
};
app()