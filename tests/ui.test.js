const { Builder, By } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const path = require('path');

(async function test() {
    const options = new chrome.Options();
    options.addArguments('--headless=new');
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--disable-gpu');

    const driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        const filePath = path.resolve(__dirname, '../index.html');
        await driver.get(`file://${filePath}`);

        const title = await driver.findElement(By.id('title'));
        console.log('✓ Тест 1: заголовок найден');

        const input = await driver.findElement(By.id('name'));
        console.log('✓ Тест 2: поле ввода найдено');

        const button = await driver.findElement(By.id('submitBtn'));
        console.log('✓ Тест 3: кнопка найдена');

        const buttonText = await button.getText();
        if (buttonText !== 'Отправить') {
            throw new Error(`Неверный текст: "${buttonText}"`);
        }
        console.log('✓ Тест 4: текст кнопки верный');

        console.log('✅ Все тесты пройдены');
        process.exit(0);
    } catch (err) {
        console.error('❌ Ошибка:', err.message);
        process.exit(1);
    } finally {
        await driver.quit();
    }
})();
