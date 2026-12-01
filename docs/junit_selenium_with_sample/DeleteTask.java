class DeleteTaskTest {
    private WebDriver driver;
    private TasksPage tasksPage;

    @BeforeEach
    void setUp() {
        driver = new ChromeDriver();            // Selenium Manager resolves the driver
        driver.get(System.getProperty("baseUrl", "http://localhost:4200"));
        tasksPage = new TasksPage(driver);
    }

    @AfterEach
    void tearDown() {
        if (driver != null) driver.quit();
    }

    @Test
    @DisplayName("Deleting an existing task removes it from the list")
    void shouldDeleteExistingTask() {
        String title = "Task to delete " + System.currentTimeMillis();
        tasksPage.addTask(title);
        assertTrue(tasksPage.isTaskDisplayed(title));

        tasksPage.deleteTask(title);

        tasksPage.waitUntilTaskGone(title);
        assertFalse(tasksPage.isTaskDisplayed(title));
    }
}