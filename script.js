document.getElementById('generate').addEventListener('click',generatePassword)
function generatePassword() {
    const length = parseInt(document.getElementById('length').value);
    const uppercase = document.getElementById('uppercase').Checked;
    const numbers = document.getElementById('numbers').Checked;
    const special = document.getElementById('special').Checked;

    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if(uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUWVXYZ';
    if(numbers) chars += '0123456789';
    if (special) chars += '!@#$%^&*()_+';

    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random()* chars.length));
    }
    document.getElementById('password').value = password;
}