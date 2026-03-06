# E-Invoicing Data Extractor

A Chrome extension that extracts invoice data from e-invoicing.taxservice.am and copies it to the clipboard in a format ready for Excel.

## Features

- Automatically adds a "Copy Data" button on invoice pages
- Extracts 6 key fields from invoices:
  - Issue date (DD/MM/YYYY format)
  - Serial number
  - Company name
  - Total amount
  - Delivery date (DD/MM/YYYY format)
  - Buyer name (first and last name only)
- Copies data in tab-separated format for easy Excel pasting
- Handles missing fields gracefully (pastes blank cells)
- Shows visual confirmation when data is copied

## Installation

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the extension folder
6. The extension is now installed and ready to use

## Usage

1. Navigate to any invoice page on `https://e-invoicing.taxservice.am/acc-doc-goods/update/[invoice-id]`
2. Click the blue "Copy Data" button in the top-right area of the page
3. A toast notification will confirm the data has been copied
4. Open Excel and paste (Ctrl+V) starting at cell A1

## Excel Column Layout

When pasted into Excel, data appears in the following columns:

- **Column A**: Issue date (DD/MM/YYYY)
- **Column B**: Serial number
- **Column C**: Company name
- **Column D**: Total amount
- **Column E**: 0 (placeholder)
- **Columns F-J**: Blank
- **Column K**: Buyer name (first and last name)
- **Column L**: Blank
- **Column M**: Delivery date (DD/MM/YYYY)

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that extracts and copies data
- `popup.html` - Extension popup (not actively used)
- `popup.js` - Popup script (not actively used)
- `background.js` - Background service worker

## License

This project is open source and available for personal and commercial use.
