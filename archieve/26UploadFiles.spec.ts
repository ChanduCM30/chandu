import { test, expect } from '@playwright/test';



test("Upload single file", async ({ page }) => {
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles("FilesUpload/File1.txt")
    await page.waitForTimeout(2000);
})



test("Upload single file2", async ({ page }) => {
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(["FilesUpload/File1.txt", "FilesUpload/File3.csv", "FilesUpload/File2.txt", "FilesUpload/File4.xlsx"])
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles([])
    await page.waitForTimeout(2000);
})

test.only("Upload single file3", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/upload");
    const filePromise = page.waitForEvent('filechooser');
    await page.locator('#drag-drop-upload').click();
    const filechoose = await filePromise;
    await filechoose.setFiles(["FilesUpload/File1.txt", "FilesUpload/File2.txt"])
    await page.waitForTimeout(2000);
})