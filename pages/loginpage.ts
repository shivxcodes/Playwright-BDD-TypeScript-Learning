export class LoginPage {

    constructor(private page) {}

    async openLoginPage() {

        await this.page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );
    }

    async login(username:string,password:string){

        await this.page
        .locator('input[name="username"]')
        .fill(username);

        await this.page
        .locator('input[name="password"]')
        .fill(password);

        await this.page
        .locator('button[type="submit"]')
        .click();
    }
}