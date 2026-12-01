public class TasksPage {
    private final WebDriver driver;
    private final WebDriverWait wait;

    public TasksPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    private By taskRow(String title) {
        return By.xpath("//li[@data-testid='task-item'][.//span[text()='" + title + "']]");
    }

    public void addTask(String title) {
        driver.findElement(By.id("new-task-input")).sendKeys(title);
        driver.findElement(By.id("add-task-btn")).click();
        wait.until(ExpectedConditions.visibilityOfElementLocated(taskRow(title)));
    }

    public void deleteTask(String title) {
        driver.findElement(taskRow(title))
                .findElement(By.cssSelector("[data-testid='delete-btn']"))
                .click();
        // confirmation dialog, if the app has one
        wait.until(ExpectedConditions.elementToBeClickable(By.id("confirm-delete"))).click();
    }

    public boolean isTaskDisplayed(String title) {
        return !driver.findElements(taskRow(title)).isEmpty();
    }

    public void waitUntilTaskGone(String title) {
        wait.until(ExpectedConditions.invisibilityOfElementLocated(taskRow(title)));
    }
}