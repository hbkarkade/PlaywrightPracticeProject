const ExcelJS = require('exceljs');
const {test} = require('@playwright/test')

const filePath = 'C:\\Users\\HP\\Downloads\\download.xlsx';

async function writeExcelFile(filePath, searchText, replaceText) 
{
const workbook = new ExcelJS.Workbook();
await workbook.xlsx.readFile(filePath);
const worksheet = workbook.getWorksheet('Sheet1');
 const output = await readExcelFile(worksheet, searchText);

        const cell = worksheet.getCell(output.row, output.column);
        cell.value = replaceText;
        await workbook.xlsx.writeFile(filePath);
};

async function readExcelFile(worksheet, searchText) 
{
    let output = {row : -1, column : -1};
    worksheet.eachRow((row, rowNumber) => {
            row.eachCell((cell, colNumber) => {
                if(cell.value ===searchText){
                   output = {row: rowNumber, column: colNumber}
                }
            });
        });
return output;
};

test('ExcelFile Upload and Download also validate e2e automation', async({page})=>{
    
    // Navigating to the URL and download action
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    // 1. Start waiting for the download before clicking (no await here)
    const downloadPromise = page.waitForEvent('download');          
    await page.locator("#downloadButton").click();
    const download = await downloadPromise;
    // 4. Save the file to a permanent path
    await download.saveAs(filePath);
    // It will read the downloaded excel and write the desired parameters
    await writeExcelFile(filePath, "Apple", "Hemant");
    await page.locator("#fileinput").setInputFiles(filePath);
    await page.pause();

    // const desiredRow =  page.getByRole('row').filter({has: page.getByText(replaceText)})
    // console.log(desiredRow);
})







