const { Builder, By } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function runTests() {
    let options = new chrome.Options();
    options.addArguments('--headless=new');
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        await driver.get('file://' + __dirname + '/../index.html');

        await driver.findElement(By.id('title'));
        console.log("✓ Тест 1: заголовок есть");

        await driver.findElement(By.id('name'));
        console.log("✓ Тест 2: поле ввода есть");

        let button = await driver.findElement(By.id('submitBtn'));
        console.log("✓ Тест 3: кнопка есть");

        let text = await button.getText();
        if (text !== 'Отправить') {
            throw new Error(`Текст кнопки: "${text}", ожидалось "Отправить"`);
        }
        console.log("✓ Тест 4: текст кнопки верный");

    } catch (err) {
        console.error("ТЕСТ УПАЛ:", err.message);
        process.exit(1);
    } finally {
        await driver.quit();
    }
}

runTests();
