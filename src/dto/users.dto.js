export class UserDataDTO {
    constructor(user) {
        this.email = user.email;
        this.name = user.name;
        this.role = user.role;
    }
}