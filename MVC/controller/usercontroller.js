
import { userList } from "../model/userModel.js";

export function handleUsers(req, res){
    const userData = userList();
    res.render('user', {users:userData});
};