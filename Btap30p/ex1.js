let n;
while(true){
    n = parseInt(Number(prompt("Nhập vào một biến số nguyên n: ")));
    if(Number(n)){
        break;
    }else{
        alert("Lỗi: Thông tin không hợp lệ!");
    }
}
if(n%2==0){
    console.log("Số "+ n +" là số chẵn");
}else{
    console.log("Số "+ n +" là số lẻ");
}

if(n<0){
    console.log("Số "+ n +" là số âm");
}else if(n ===0){
    console.log("Số "+ n +" là số bằng 0");
}else{
    console.log("Số "+ n +" là số dương");
}

if(n>0){
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}else{
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}