const message = document.querySelector('.message');

const actualDate = new Date();
const day = actualDate.getDate();
const month = actualDate.getMonth() + 1;

const convertedDate = `${day}/${month}`;

if (convertedDate === '25/12') {
    message.textContent = "Yes";
}