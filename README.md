# ProSheet - Google Sheets Web App Framework (No Code)

A lightweight Google Apps Script framework that transforms a standard Google Sheet into a secure, multi-user web portal using no-code configuration.

This repository provides the client-side frontend for a powerful, configuration-driven backend framework. It is designed for operations teams, data managers, and developers who need to rapidly deploy internal tools without spinning up traditional databases and custom backends.

By utilizing a central **Config** tab within Google Sheets, administrators can define column data types, enforce strict cross-column mathematical validation, handle file uploads directly to Google Drive, implement cascading dependencies, and manage row-level user permissions—all without writing a single line of code. It effectively turns Google Sheets into a secure, dynamic Backend-as-a-Service (BaaS).

## ✨ Features

* **Row-Level Security & Admins:** Users log into the web app and can only see/edit rows where their email is assigned. **Row Admins** have elevated privileges to edit or delete records.
* **Smart Deletions:** Admins can choose to "Soft Delete" (hide the row from the UI) or "Hard Delete" (clear contents safely without breaking sheet formatting).
* **Direct File Uploads:** Supports secure file uploads directly to a specified Google Drive folder, complete with local size and extension validation, and automatic file prefixing (`ColumnName_RowNumber_FileName`).
* **Auto-Auditing:** The `CreatedBy` field automatically locks and securely captures the submitter's email upon creation.
* **No-Code Configuration:** Define column data types (text, number, date, dropdown, checkbox, file, email), editability, and static options directly in the spreadsheet.
* **Strict Length Enforcement:** Set exact minimum and maximum character/digit limits on text and number fields, verified both in the browser and securely on the backend.
* **Create-Only & Hidden Fields:** Lock fields immediately after row creation (e.g., initial request details), or hide internal calculation/admin columns entirely from the frontend UI.
* **Cascading Dynamic Dropdowns:** Create dependencies (e.g., `Manager` ➔ `Supervisor` ➔ `Assistant`) that populate dynamically from a reference sheet.
* **Cross-Column Validation Engine:** Enforce strict mathematical rules before a row saves (e.g., `HoursSpent + ExtraHours <= MaxHours`). Smartly bypasses limits if budget columns are left blank.
* **Conditional Requirements:** Make fields mandatory based on dynamic criteria (e.g., If `Priority == 'High'`, then `DueDate` is required).

---

## 🚀 Setup Guide

To use this framework, you will import our provided template and connect it to the centralized backend library.

### Phase 1: Prepare Your Spreadsheet (The Database)
1. Download the **`Pro_sheet_web.xlsx`** file from this repository.
2. Go to Google Drive, click **New > File Upload**, and upload the file.
3. Open the uploaded file. Go to **File > Save as Google Sheets**. (You can delete the original `.xlsx` file from Drive afterward).
4. Share the spreadsheet and set access to **Anyone with the link as Editor**.
5. Familiarize yourself with the tabs:
   * **`Data`**: Where your user records are stored. Do not remove the `Email`, `RowAdmin`, `IsDeleted`, or `CreatedBy` columns. You can keep the `RowAdmin`, `IsDeleted`, and `CreatedBy` columns at the end after your actual data columns, but **leave the `Email` column at the beginning**.
   * **`Config`**: The control center where you define column rules and cascading dropdowns.
   * **`Lookup`**: The reference sheet for dynamic dropdown options.

### Phase 2: Deploying the Web App
1. Open your newly saved Google Sheet.
2. Go to **Extensions > Apps Script**.
3. **Connect the Backend Library:**
   * Click the **+** next to "Libraries" in the left sidebar.
   * Paste this Script ID: **`1bC85p3QOhnUUxJXPLOj5b73QRWP_WCQq9dY9EUsRWnI7nxoXmg-MoJ2g`**
   * Select the latest version and set the identifier strictly to **`DataLib`**. Click **Add**.
4. **Configure OAuth Scopes:**
   * Click the **Project Settings** (gear icon) on the left sidebar and check "Show `appsscript.json` manifest file in editor".
   * Go back to the editor (the `< >` icon), open `appsscript.json`, and ensure your `oauthScopes` look exactly like this:
     ```json
     "oauthScopes": [
         "[https://www.googleapis.com/auth/spreadsheets](https://www.googleapis.com/auth/spreadsheets)",
         "[https://www.googleapis.com/auth/userinfo.email](https://www.googleapis.com/auth/userinfo.email)",
         "[https://www.googleapis.com/auth/script.external_request](https://www.googleapis.com/auth/script.external_request)",
         "[https://www.googleapis.com/auth/drive](https://www.googleapis.com/auth/drive)"
     ]
     ```
5. **Add the Code:**
   * Copy the contents of `Code.gs` from this repository and paste it into your `Code.gs` file, replacing any default code.
   * Update the `SPREADSHEET_ID` variable at the top of the file with your Google Sheet's ID (found in your spreadsheet's URL between `/d/` and `/edit`).
6. **Deploy:**
   * Click **Deploy > New Deployment** in the top right.
   * Select the gear icon next to "Select type" and choose **Web App**.
   * **Execute as:** User accessing the web app.
   * **Who has access:** Anyone with a Google Account (or restrict it to your specific Google Workspace domain).
   * Click **Deploy**. Authorize the permissions when prompted (you will need to click Advanced > Go to project), and share the resulting Web App URL with your users!

---

## 🛠️ Configuration Guide (The `Config` Sheet)

The entire application is managed from the `Config` tab. It is broken into 5 distinct tables reading from left to right. Here is exactly what every column does.

### 1. Main Column Definitions
This section controls the UI and basic behavior of every field.

* **`ColumnName`**: Must exactly match the header in your `Data` tab.
* **`DataType`**: Choose from `text`, `number`, `date`, `dropdown`, `checkbox`, `email`, or `file`.
* **`CreateOnly`**: (`TRUE`/`FALSE`) If TRUE, users can fill this field out when creating a new entry, but it becomes read-only when editing the row later.
* **`Editable`**: (`TRUE`/`FALSE`) If TRUE, the field can be edited in the main table.
* **`Required`**: (`TRUE`/`FALSE`) If TRUE, the form cannot be saved if this field is blank.
* **`MinLength` / `MaxLength`**: Set explicit numeric limits on how many characters/digits a user can type. (e.g., Set both to `10` for strict 10-digit enforcement).
* **`DropdownOptions`**: A comma-separated list of static options for dropdowns (e.g., `Low, Medium, High`). Leave blank if using Cascading dropdowns.
* **`AllowedExtensions`**: (For `file` types only) Comma-separated list of allowed file types (e.g., `jpg, jpeg, pdf`).
* **`MaxFileSizeMB`**: (For `file` types only) The maximum file size allowed in Megabytes (e.g., `3`).
* **`Description`**: Text that appears as a tooltip when a user hovers over the field.
* **`FreezeUpTo`**: (`TRUE`/`FALSE`) Pins this column to the left side of the web app so it stays visible while scrolling horizontally.
* **`Hidden`**: (`TRUE`/`FALSE`) Completely hides the column from the Web App UI (perfect for internal tracking like `RowAdmin` or `IsDeleted`).

> **💡 Pro-Tip for Mobile Numbers & ZIP Codes:** 
> Always set the `DataType` for phone numbers and ZIP codes to **`text`** (not `number`). This prevents Google Sheets from automatically deleting leading zeros (e.g., turning `098765` into `98765`) and ensures `MinLength` and `MaxLength` rules evaluate the exact characters the user typed.

### 2. Sheet-Wide Settings 
General application controls.

* **`WebsiteTitle`**: The name of your application. This dynamically updates the header `<h1>` and the browser tab title.
* **`AllowNewEntries`**: Set Value to `TRUE` or `FALSE` to toggle whether users see the "+ Add new entry" button.
* **`UploadFolderId`**: The string of letters/numbers from your Google Drive folder's URL where uploaded files will be securely saved. *(Note: Users must have Editor access to this folder).*

### 3. Validation Rules 
Enforce cross-column mathematical or logical rules. Checked securely on the backend before any save occurs. 
*Note: If an optional limit column (like `MaxHours`) is left blank in the spreadsheet, the math engine intelligently skips the rule for that row.*

| RuleName | LeftColumns | Operator | RightColumns | ErrorMessage |
| :--- | :--- | :--- | :--- | :--- |
| **Total incl. extra within budget** | `HoursSpent,ExtraHours` | `<=` | `MaxHours` | "Regular + extra hours cannot exceed the max hours allowed." |

### 4. Conditional Requirements 
Dynamically force users to fill out specific fields based on criteria. Trigger operators support text matches (`==`, `!=`) and numeric bounds (`<`, `>`, `<=`, `>=`). 
*Note: If the `TriggerOperator` column is left blank, the system defaults to `==` automatically.*

| TriggerColumn | TriggerOperator | TriggerValue | RequiredColumn | RequiredErrorMessage |
| :--- | :--- | :--- | :--- | :--- |
| **Status** | `==` | `In Progress,Done` | `HoursSpent` | "Enter hours spent once work has started." |
| **HoursSpent** | `>=` | `5` | `ManagedBy` | "Select ManagedBy when hours spent is greater than or equal to 5." |

### 5. Cascading Dropdowns
Drive your dropdown options dynamically from the `Lookup` tab. By mapping dependencies, dropdowns filter automatically based on parent selections.

| TargetColumn | SourceSheet | SourceColumn | DependsOnColumns | FilterColumns |
| :--- | :--- | :--- | :--- | :--- |
| **ManagedBy** | `Lookup` | `Manager` | | |
| **SupervisedBy** | `Lookup` | `Supervisor` | `ManagedBy` | `Manager` |
| **AssistedBy** | `Lookup` | `Assistant` | `ManagedBy,SupervisedBy` | `Manager,Supervisor` |

### 6. Conditional Editability
Dynamically lock or unlock form fields based on user selections in other columns. This overrides the base `Editable` setting.

| EditTriggerColumn | EditTriggerOperator | EditTriggerValue | EditableColumn |
| :--- | :--- | :--- | :--- |
| **Status** | `==` | `In Progress,Done` | `HoursSpent` |

*In this example, the `HoursSpent` field is greyed out and locked. It instantly unlocks only when the user selects "In Progress" or "Done" from the Status dropdown.*
---

## 🔒 Security Notes
* **Data Ownership:** The `Email` column acts as the absolute source of truth. Users cannot view, edit, or delete rows where their email is not present in that column. Multiple users can share a row by comma-separating their emails.
* **Tamper-Proofing:** Validation is executed **both** on the client-side UI and securely on the centralized backend. Malicious users bypassing the UI cannot force invalid data, unauthorized edits, or unapproved file extensions into the spreadsheet.
* **Audit Trails:** The `CreatedBy` field is securely populated server-side with the active user's Google Account email. The client cannot spoof this value.
