
enum userRole {
    Admin = "ADMIN",
    User = "USER",
    Guest = "GUEST"
}


function checkRole(role:userRole){
    return role
}

console.log(checkRole(userRole.Admin))

enum Status{
    Approved = 101,
    Success,
    Pending,
}

console.log(Status.Success)