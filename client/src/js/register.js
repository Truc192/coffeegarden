import { auth, db } from './firebase-config.js '
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const inpUsername = document.querySelector("#username");
const inpEmail = document.querySelector("#email");
const inpPwd = document.querySelector("#password");
const inpConfirmPwd = document.querySelector("#confirm-password");
const registerForm = document.querySelector("#register-form");

const handleRegister = function (event) {
    event.preventDefault();
    let username = inpUsername.value;
    let email = inpEmail.value;
    let password = inpPwd.value;
    let confirmPassword = inpConfirmPwd.value;
    let role_id = 2;

    if (!username || !password || !confirmPassword) {
        alert("Vui lòng nhập đầy đủ tất cả thông tin");
        return;
    }

    if (password !== confirmPassword) {
        alert("Mật khẩu không chính xác. Vui lòng nhập lại!")
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
    .then((userCrendential) =>{
        const user = userCrendential.user;
        const userData = {
            username,
            email,
            password,
            role_id,
            balance: 0,
        }

        return addDoc(collection(db, "user"), userData);

    })
    .then (()=>{
        alert("Đăng kí thành công.");
        window.location.href= "login.html";
    })
    .catch((e)=>{
        alert("Lỗi:"+e.message)
    })



}

registerForm.addEventListener('submit', handleRegister);
